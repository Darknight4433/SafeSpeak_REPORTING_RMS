package org.safespeak.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class TaskItem(
    val id: String,
    val title: String,
    val category: String,
    val isDone: Boolean
)

@Composable
fun MyDayScreen() {
    val tasks = remember {
        mutableStateListOf(
            TaskItem("1", "Morning reflection & positive intention", "Morning Routine", true),
            TaskItem("2", "Attend 3rd period science class", "Education", true),
            TaskItem("3", "30-minute physical walk or recreation", "Healthy Habit", false),
            TaskItem("4", "Complete SafeSpeak decision story", "Skill Practice", false),
            TaskItem("5", "Prepare questions for tomorrow's counselor session", "Continuity of Care", false)
        )
    }

    val primaryTeal = Color(0xFF0F766E)

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFF8FAFC))
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        item {
            Text(
                text = "My Day & Support",
                fontSize = 24.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF0F172A)
            )
            Text(
                text = "Structured daily habits, progress milestones, and ongoing care.",
                fontSize = 14.sp,
                color = Color(0xFF64748B)
            )
        }

        // Daily Routine Checklist
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Daily Routine",
                            fontWeight = FontWeight.Bold,
                            fontSize = 16.sp,
                            color = Color(0xFF1E293B)
                        )
                        Text(
                            text = "${tasks.count { it.isDone }} of ${tasks.size} Completed",
                            color = primaryTeal,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp
                        )
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    tasks.forEachIndexed { index, task ->
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 6.dp)
                        ) {
                            Checkbox(
                                checked = task.isDone,
                                onCheckedChange = { checked ->
                                    tasks[index] = task.copy(isDone = checked)
                                },
                                colors = CheckboxDefaults.colors(checkedColor = primaryTeal)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Column {
                                Text(
                                    text = task.title,
                                    fontSize = 14.sp,
                                    color = if (task.isDone) Color(0xFF94A3B8) else Color(0xFF1E293B),
                                    fontWeight = if (task.isDone) FontWeight.Normal else FontWeight.Medium
                                )
                                Text(
                                    text = task.category,
                                    fontSize = 11.5.sp,
                                    color = Color(0xFF94A3B8)
                                )
                            }
                        }
                    }
                }
            }
        }

        // Rehabilitation Progress Timeline
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0xFFF8FAFC)),
                modifier = Modifier.fillMaxWidth(),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Text(
                        text = "Rehabilitation & Reintegration Journey",
                        fontWeight = FontWeight.Bold,
                        fontSize = 16.sp,
                        color = Color(0xFF1E293B)
                    )
                    Spacer(modifier = Modifier.height(12.dp))

                    val milestones = listOf(
                        "Transition Home Completed" to "Verified by case team",
                        "45 Days Routine Adherence" to "Consistent positive check-ins",
                        "School Attendance Milestone" to "Maintaining >90% participation",
                        "Community Leadership Project" to "Upcoming goal"
                    )

                    milestones.forEachIndexed { i, (title, sub) ->
                        Row(
                            verticalAlignment = Alignment.Top,
                            modifier = Modifier.padding(vertical = 4.dp)
                        ) {
                            Text(if (i < 3) "✅ " else "⏳ ", fontSize = 14.sp)
                            Column {
                                Text(title, fontWeight = FontWeight.SemiBold, fontSize = 13.5.sp)
                                Text(sub, color = Color(0xFF64748B), fontSize = 12.sp)
                            }
                        }
                    }
                }
            }
        }

        // Counselor Video Consultation Link
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color(0xFFEFF6FF)),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.VideoCall, contentDescription = null, tint = Color(0xFF2563EB))
                        Spacer(modifier = Modifier.width(10.dp))
                        Text(
                            text = "Next Video Consultation",
                            fontWeight = FontWeight.Bold,
                            fontSize = 16.sp,
                            color = Color(0xFF1E40AF)
                        )
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "Scheduled with Dr. Sarah Jenkins (Rehabilitation Counselor)",
                        fontSize = 13.5.sp,
                        color = Color(0xFF1E3A8A)
                    )
                    Text(
                        text = "Tomorrow at 4:30 PM (Private, End-to-End Encrypted Room)",
                        fontSize = 12.5.sp,
                        color = Color(0xFF3B82F6)
                    )
                    Spacer(modifier = Modifier.height(14.dp))
                    Button(
                        onClick = { /* Launch WebRTC / LiveKit room */ },
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF2563EB)),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Icon(Icons.Default.PhoneInTalk, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text("Join Video Room")
                    }
                }
            }
        }

        // Urgent Help / Confidential Request Button
        item {
            Button(
                onClick = { /* Confidential Help Request */ },
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFDC2626)),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp)
            ) {
                Icon(Icons.Default.Warning, contentDescription = null)
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = "Request Urgent Counselor Support",
                    fontWeight = FontWeight.Bold,
                    fontSize = 15.sp
                )
            }
            Spacer(modifier = Modifier.height(20.dp))
        }
    }
}
