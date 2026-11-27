import { database } from '@/lib/firebase';
import { ref, get, set, update, onValue, off } from 'firebase/database';

export interface PairingSession {
  code: string;
  host: string;
  port: number;
  status: 'available' | 'paired' | 'expired';
  createdAt: number;
  expiresAt: number;
  paired: boolean;
  pairedDevice?: string;
  aiModel?: string;
}

export const PAIRING_STORAGE_KEY = 'safespeak_paired_laptop';

/**
 * Format raw user input into standard 8-character format (XXXX-XXXX)
 */
export function formatPairingCode(input: string): string {
  const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  if (cleaned.length > 4) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
  }
  return cleaned;
}

/**
 * Normalize pairing code for Firebase path (removes hyphens, uppercase)
 */
export function normalizePairingCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Generate a random 8-character pairing code (alphanumeric, excluding confusing characters 0/O, 1/I)
 */
export function generatePairingCode(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${result.slice(0, 4)}-${result.slice(4)}`;
}

/**
 * Look up pairing session in Firebase RTDB
 */
export async function lookupPairingSession(code: string): Promise<{ success: boolean; session?: PairingSession; error?: string }> {
  const cleanCode = normalizePairingCode(code);
  if (cleanCode.length !== 8) {
    return { success: false, error: 'Pairing code must be 8 characters (e.g. K7M4-X9P2)' };
  }

  try {
    const sessionRef = ref(database, `pairingSessions/${cleanCode}`);
    const snapshot = await get(sessionRef);

    if (!snapshot.exists()) {
      return { success: false, error: 'Pairing code not found or invalid. Please check the code on your laptop.' };
    }

    const session = snapshot.val() as PairingSession;
    const now = Date.now();

    // Check expiry
    if (session.expiresAt && now > session.expiresAt) {
      return { success: false, error: 'This pairing code has expired (valid for 5 minutes). Please check your laptop for a fresh code.' };
    }

    if (session.status === 'expired') {
      return { success: false, error: 'This session has expired. Restart START-AI-SERVER.bat on your laptop for a new code.' };
    }

    return { success: true, session };
  } catch (err: any) {
    console.error('Pairing lookup error:', err);
    return { success: false, error: `Could not verify code with Firebase: ${err.message || 'Network error'}` };
  }
}

/**
 * Complete pairing: mark session as paired in Firebase and save connection details
 */
export async function confirmPairing(code: string, deviceName = 'Client App'): Promise<boolean> {
  const cleanCode = normalizePairingCode(code);
  try {
    const sessionRef = ref(database, `pairingSessions/${cleanCode}`);
    await update(sessionRef, {
      paired: true,
      status: 'paired',
      pairedDevice: deviceName,
      pairedAt: Date.now()
    });
    return true;
  } catch (err) {
    console.warn('Could not mark pairing session as paired:', err);
    return true; // Still allow local connection even if RTDB write is restricted
  }
}

/**
 * Save paired laptop info to localStorage for auto-reconnect
 */
export function savePairedHost(host: string, port: number, code?: string) {
  try {
    const payload = { host, port, code, timestamp: Date.now() };
    localStorage.setItem(PAIRING_STORAGE_KEY, JSON.stringify(payload));
    // Also update legacy phonebooth key so both components sync seamlessly
    localStorage.setItem('safespeak_ai_server_address', `ws://${host}:${port}`);
  } catch (e) {
    console.error('Failed to save paired host:', e);
  }
}

/**
 * Get previously paired host from localStorage
 */
export function getSavedPairedHost(): { host: string; port: number; code?: string } | null {
  try {
    const data = localStorage.getItem(PAIRING_STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    // ignore
  }
  return null;
}

/**
 * Test connectivity to the paired host via WebSocket ping
 */
export function testHostConnectivity(host: string, port: number, timeoutMs = 3500): Promise<{ reachable: boolean; error?: string }> {
  return new Promise((resolve) => {
    let settled = false;
    const wsUrl = `ws://${host}:${port}`;
    let ws: WebSocket | null = null;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { ws?.close(); } catch {}
        resolve({
          reachable: false,
          error: `Connection timed out (${Math.round(timeoutMs / 1000)}s). Ensure both laptop & device are on the same Wi-Fi or Hotspot.`
        });
      }
    }, timeoutMs);

    try {
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          try { ws?.close(); } catch {}
          resolve({ reachable: true });
        }
      };

      ws.onerror = (e) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          try { ws?.close(); } catch {}
          resolve({
            reachable: false,
            error: 'Connection refused. Ensure START-AI-SERVER.bat is running on your laptop and Windows Firewall allows port ' + port + '.'
          });
        }
      };
    } catch (err: any) {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve({ reachable: false, error: err.message || 'Failed to initialize connection' });
      }
    }
  });
}
