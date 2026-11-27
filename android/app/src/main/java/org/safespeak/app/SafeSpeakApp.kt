package org.safespeak.app

import android.app.Application
import com.google.firebase.FirebaseApp
import com.google.firebase.database.FirebaseDatabase

class SafeSpeakApp : Application() {
    override fun onCreate() {
        super.onCreate()
        try {
            FirebaseApp.initializeApp(this)
            // Enable offline persistence for Realtime Database
            FirebaseDatabase.getInstance("https://safespeak-6c554-default-rtdb.asia-southeast1.firebasedatabase.app")
                .setPersistenceEnabled(true)
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
}
