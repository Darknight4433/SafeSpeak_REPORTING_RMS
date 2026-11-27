// SafeSpeak Ecosystem Types & Data Models

export type ChildPathway = 'everyday' | 'rehabilitation' | 'developmental';

export type UserRole = 'child' | 'counselor' | 'authority' | 'admin' | 'caregiver';

export interface ChildProfile {
  id: string;
  name: string;
  nickname?: string;
  age: number;
  avatar: string;
  pathway: ChildPathway;
  counselorId?: string;
  counselorName?: string;
  caseNumber?: string;
  joinedDate: string;
  emergencyContact?: string;
  notes?: string;
}

export interface AiCompanionMessage {
  id: string;
  sender: 'child' | 'ai' | 'system';
  text: string;
  timestamp: number;
  emotion?: 'empathetic' | 'encouraging' | 'thoughtful' | 'supportive' | 'calm';
  suggestedAction?: {
    type: 'game' | 'breathing' | 'counselor' | 'routine';
    label: string;
    targetId?: string;
  };
}

export interface DailyMoodRecord {
  id: string;
  childId: string;
  date: string; // YYYY-MM-DD
  mood: 'great' | 'good' | 'okay' | 'sad' | 'anxious' | 'frustrated';
  intensity: number; // 1-5
  note?: string;
  tags?: string[];
  timestamp: number;
}

export interface RoutineTask {
  id: string;
  childId: string;
  title: string;
  description: string;
  category: 'morning' | 'afternoon' | 'evening' | 'habit' | 'rehab';
  time?: string;
  completed: boolean;
  assignedBy: 'self' | 'counselor';
  rewardPoints: number;
}

export interface GameChoice {
  id: string;
  text: string;
  nextNodeId: string;
  feedback: string;
  impactNote?: string;
  growthCategory: 'empathy' | 'communication' | 'self_control' | 'courage' | 'reflection';
}

export interface GameNode {
  id: string;
  situation: string;
  speaker?: string;
  dialogue?: string;
  image?: string;
  choices: GameChoice[];
  isEnding?: boolean;
  reflectionQuestion?: string;
}

export interface DecisionGame {
  id: string;
  title: string;
  subtitle: string;
  category: 'conflict' | 'peer_pressure' | 'emotion' | 'decision' | 'communication';
  description: string;
  durationMinutes: number;
  badge: {
    name: string;
    icon: string;
    description: string;
  };
  startNodeId: string;
  nodes: Record<string, GameNode>;
}

export interface CounsellingAppointment {
  id: string;
  childId: string;
  childName: string;
  counselorId: string;
  counselorName: string;
  dateTime: string; // ISO string
  displayTime: string;
  durationMinutes: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'in_progress';
  meetingRoomId: string;
  topic?: string;
  counselorNotes?: string;
}

export interface CaseMilestone {
  id: string;
  title: string;
  targetDate: string;
  completedDate?: string;
  status: 'pending' | 'achieved' | 'in_progress';
  description: string;
}

export interface CaseRecord {
  id: string;
  caseNumber: string;
  childAlias: string;
  childId: string;
  age: number;
  assignedCounselor: string;
  assignedOfficer: string;
  rehabilitationStatus: 'Intake' | 'Active Community Care' | 'Reintegration Review' | 'Graduated' | 'Closed';
  startDate: string;
  lastReviewDate: string;
  nextHearingDate?: string;
  milestones: CaseMilestone[];
  counselorReviewSummary: string;
  schoolAttendanceRate: number; // percentage
  routineAdherenceRate: number; // percentage
  timelineEvents: Array<{
    date: string;
    title: string;
    category: 'legal' | 'counseling' | 'milestone' | 'support';
    summary: string;
    verifiedBy: string;
  }>;
}

export interface CounselorNote {
  id: string;
  childId: string;
  date: string;
  sessionType: 'routine' | 'crisis' | 'video' | 'review';
  clinicalObservation: string;
  recommendedAction: string;
  isConfidential: boolean; // Not visible to outside agencies without court order
}
