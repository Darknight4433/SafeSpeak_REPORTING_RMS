package org.safespeak.app.ui.screens

import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Air
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun FeelScreen() {
    var selectedMood by remember { mutableStateOf<String?>("Calm") }
    var reflectionText by remember { mutableStateOf("") }
    var savedSuccess by remember { mutableStateOf(false) }
    var isBreathingActive by remember { mutableStateOf(false) }

    val primaryTeal = Color(0xFF0F766E)

    // Breathing Animation
    val infiniteTransition = rememberInfiniteTransition(label = "breathing")
    val scale by infiniteTransition.animateFloat(
        initialValue = 0.85f,
        targetValue = 1.25f,
        animationSpec = infiniteRepeatable(
            animation = tween(4000, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "scale"
    )

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF8FAFC))
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(20.dp)
    ) {
        item {
            Text(
                text = "Feel & Reflect",
                fontSize = 24.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF0F172A)
            )
            Text(
                text = "Your safe space to notice how you're doing without judgment.",
                fontSize = 14.sp,
                color = Color(0xFF64748B)
            )
        }

        // Mood Selector
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Text(
                        text = "How does your body and mind feel today?",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF1E293B)
                    )
                    Spacer(modifier = Modifier.height(16.dp))

                    val moods = listOf(
                        "Joyful" to "😄",
                        "Calm" to "😌",
                        "Tired" to "🥱",
                        "Worried" to "😟",
                        "Angry" to "😤",
                        "Lonely" to "🥺"
                    )

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        moods.forEach { (name, emoji) ->
                            val isSelected = selectedMood == name
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(if (isSelected) Color(0xFFCCFBF1) else Color(0xFFF8FAFC))
                                    .clickable { selectedMood = name }
                                    .padding(vertical = 10.dp, horizontal = 8.dp)
                            ) {
                                Text(emoji, fontSize = 28.sp)
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = name,
                                    fontSize = 11.sp,
                                    fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal,
                                    color = if (isSelected) primaryTeal else Color(0xFF64748B)
                                )
                            }
                        }
                    }
                }
            }
        }

        // 4-4-4 Calming Box Breathing Exercise
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0xFFF0FDFA)),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(Icons.Default.Air, contentDescription = null, tint = primaryTeal)
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "Calming 4-4-4 Breathing Exercise",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold,
                            color = primaryTeal
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Box(
                        modifier = Modifier
                            .size(110.dp)
                            .scale(if (isBreathingActive) scale else 1f)
                            .clip(CircleShape)
                            .background(Color(0xFF99F6E4)),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = if (isBreathingActive) "Breathe..." else "Tap to Relax",
                            color = primaryTeal,
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Button(
                        onClick = { isBreathingActive = !isBreathingActive },
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = primaryTeal)
                    ) {
                        Text(if (isBreathingActive) "Pause" else "Start 2-Minute Breathing")
                    }
                }
            }
        }

        // Daily Reflection Journal
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Text(
                        text = "Daily Reflection",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF1E293B)
                    )
                    Text(
                        text = "What was one thing you did well today, or something you learned?",
                        fontSize = 13.sp,
                        color = Color(0xFF64748B)
                    )
                    Spacer(modifier = Modifier.height(14.dp))

                    OutlinedTextField(
                        value = reflectionText,
                        onValueChange = { reflectionText = it },
                        placeholder = { Text("Write your thoughts here... only you and your supportive counselor can review your progress.") },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(110.dp),
                        shape = RoundedCornerShape(14.dp)
                    )

                    Spacer(modifier = Modifier.height(14.dp))

                    Button(
                        onClick = {
                            if (reflectionText.isNotBlank()) {
                                savedSuccess = true
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = primaryTeal),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.align(Alignment.End)
                    ) {
                        Icon(Icons.Default.Check, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(if (savedSuccess) "Saved to SafeSpeak" else "Save Reflection")
                    }
                }
            }
        }
    }
}
