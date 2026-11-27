package org.safespeak.app.data

import com.google.firebase.database.FirebaseDatabase
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

data class PairingSession(
    val host: String = "",
    val port: Int = 8765,
    val status: String = "available",
    val createdAt: Long = 0L,
    val expiresAt: Long = 0L,
    val paired: Boolean = false,
    val pairedDevice: String? = null
)

object PairingManager {
    private const val DB_URL = "https://safespeak-6c554-default-rtdb.asia-southeast1.firebasedatabase.app"

    fun normalizeCode(raw: String): String {
        return raw.uppercase().replace(Regex("[^A-Z0-9]"), "")
    }

    fun formatDisplayCode(raw: String): String {
        val clean = normalizeCode(raw).take(8)
        return if (clean.length > 4) {
            "${clean.substring(0, 4)} - ${clean.substring(4)}"
        } else {
            clean
        }
    }

    suspend fun verifyAndConnect(rawCode: String): Result<PairingSession> {
        val cleanCode = normalizeCode(rawCode)
        if (cleanCode.length != 8) {
            return Result.failure(IllegalArgumentException("Pairing code must be 8 characters (e.g. K7M4-X9P2)"))
        }

        return suspendCancellableCoroutine { continuation ->
            val db = FirebaseDatabase.getInstance(DB_URL)
            val sessionRef = db.getReference("pairingSessions").child(cleanCode)

            sessionRef.get().addOnSuccessListener { snapshot ->
                if (!snapshot.exists()) {
                    continuation.resume(Result.failure(Exception("Pairing code not found. Please check your laptop terminal.")))
                    return@addOnSuccessListener
                }

                val host = snapshot.child("host").getValue(String::class.java) ?: ""
                val port = snapshot.child("port").getValue(Int::class.java) ?: 8765
                val status = snapshot.child("status").getValue(String::class.java) ?: "available"
                val createdAt = snapshot.child("createdAt").getValue(Long::class.java) ?: 0L
                val expiresAt = snapshot.child("expiresAt").getValue(Long::class.java) ?: 0L
                val paired = snapshot.child("paired").getValue(Boolean::class.java) ?: false

                val now = System.currentTimeMillis()
                if (expiresAt in 1..<now) {
                    continuation.resume(Result.failure(Exception("Pairing code has expired. Restart START-AI-SERVER.bat on your laptop for a new code.")))
                    return@addOnSuccessListener
                }

                val session = PairingSession(
                    host = host,
                    port = port,
                    status = status,
                    createdAt = createdAt,
                    expiresAt = expiresAt,
                    paired = paired
                )

                // Mark session as paired in Firebase
                sessionRef.updateChildren(
                    mapOf(
                        "paired" to true,
                        "status" to "paired",
                        "pairedDevice" to "Android Mobile App",
                        "pairedAt" to now
                    )
                )

                continuation.resume(Result.success(session))
            }.addOnFailureListener { err ->
                continuation.resume(Result.failure(err))
            }
        }
    }
}
