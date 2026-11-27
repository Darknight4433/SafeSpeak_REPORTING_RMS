package org.safespeak.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class GameScenario(
    val id: String,
    val title: String,
    val category: String,
    val description: String,
    val badgeName: String,
    val badgeIcon: String
)

@Composable
fun PlayScreen() {
    var activeGameId by remember { mutableStateOf<String?>(null) }
    var currentNodeIndex by remember { mutableStateOf(0) }
    var selectedFeedback by remember { mutableStateOf<String?>(null) }
    val primaryTeal = Color(0xFF0F766E)

    val games = listOf(
        GameScenario(
            "unexpected_arg",
            "The Unexpected Argument",
            "Friendship & Communication",
            "Leo sits alone looking hurt over a misunderstanding. Practice resolving conflict calmly.",
            "Peace Builder",
            "🤝"
        ),
        GameScenario(
            "peer_pressure",
            "The Party Invitation",
            "Healthy Boundaries",
            "Standing firm in your personal recovery boundaries without fear of being judged.",
            "Shield of Wisdom",
            "🛡️"
        ),
        GameScenario(
            "team_challenge",
            "The Team Challenge",
            "Cooperation & Inclusion",
            "How to speak up and make sure quieter teammates feel included during group projects.",
            "Team Harmonizer",
            "🏆"
        )
    )

    if (activeGameId == null) {
        // Game Library List
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xFFF8FAFC))
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item {
                Text(
                    text = "Interactive Decision Games",
                    fontSize = 24.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF0F172A)
                )
                Text(
                    text = "Practise life skills, communication, and decision-making through real-life stories.",
                    fontSize = 14.sp,
                    color = Color(0xFF64748B)
                )
            }

            items(games) { game ->
                Card(
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            activeGameId = game.id
                            currentNodeIndex = 0
                            selectedFeedback = null
                        }
                ) {
                    Row(
                        modifier = Modifier.padding(20.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(50.dp)
                                .clip(RoundedCornerShape(14.dp))
                                .background(Color(0xFFFEF3C7)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(game.badgeIcon, fontSize = 24.sp)
                        }
                        Spacer(modifier = Modifier.width(16.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = game.title,
                                fontWeight = FontWeight.Bold,
                                fontSize = 16.sp,
                                color = Color(0xFF1E293B)
                            )
                            Text(
                                text = game.category,
                                fontSize = 12.sp,
                                color = primaryTeal,
                                fontWeight = FontWeight.SemiBold
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = game.description,
                                fontSize = 13.sp,
                                color = Color(0xFF64748B),
                                lineHeight = 18.sp
                            )
                        }
                        Icon(Icons.Default.ChevronRight, contentDescription = null, tint = Color(0xFF94A3B8))
                    }
                }
            }
        }
    } else {
        // Active Scenario Player
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xFFF8FAFC))
                .padding(20.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(onClick = { activeGameId = null }) {
                    Text("← Back to Games", color = primaryTeal, fontWeight = FontWeight.Bold)
                }
                IconButton(onClick = {
                    currentNodeIndex = 0
                    selectedFeedback = null
                }) {
                    Icon(Icons.Default.Refresh, contentDescription = "Restart", tint = Color(0xFF64748B))
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(20.dp)) {
                    Text(
                        text = "The Situation",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Bold,
                        color = primaryTeal
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "You enter the cafeteria and notice your friend Leo sitting alone with arms crossed. When you wave, he turns away. What do you do?",
                        fontSize = 15.sp,
                        lineHeight = 22.sp,
                        fontWeight = FontWeight.Medium,
                        color = Color(0xFF1E293B)
                    )
                }
            }

            Spacer(modifier = Modifier.height(18.dp))
            Text(
                text = "Choose your response:",
                fontSize = 14.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF475569)
            )
            Spacer(modifier = Modifier.height(10.dp))

            val choices = listOf(
                "Approach calmly: \"Hey Leo, can we talk about what happened?\"" to "Approaching with curiosity keeps conversations open without triggering defenses.",
                "Feel offended and shout: \"Why are you ignoring me?!\"" to "Reacting defensively often escalates misunderstandings.",
                "Ignore him and leave to sit alone." to "Withdrawing prevents resolving the situation and leaves unresolved hurt."
            )

            choices.forEachIndexed { idx, (choice, feedback) ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { selectedFeedback = feedback }
                ) {
                    Text(
                        text = choice,
                        fontSize = 14.sp,
                        color = Color(0xFF1E293B),
                        modifier = Modifier.padding(16.dp),
                        lineHeight = 20.sp
                    )
                }
                Spacer(modifier = Modifier.height(10.dp))
            }

            if (selectedFeedback != null) {
                Spacer(modifier = Modifier.height(10.dp))
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFF0FDF4)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(Icons.Default.EmojiEvents, contentDescription = null, tint = Color(0xFF16A34A))
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("SafeSpeak Insight", fontWeight = FontWeight.Bold, color = Color(0xFF15803D))
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = selectedFeedback ?: "",
                            fontSize = 13.5.sp,
                            color = Color(0xFF166534),
                            lineHeight = 19.sp
                        )
                    }
                }
            }
        }
    }
}
