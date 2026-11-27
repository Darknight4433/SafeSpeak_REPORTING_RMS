package org.safespeak.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import org.safespeak.app.ui.screens.*

sealed class Screen(val route: String, val title: String, val icon: ImageVector) {
    object Home : Screen("home", "Home", Icons.Default.Home)
    object Talk : Screen("talk", "Talk", Icons.Default.Mic)
    object Feel : Screen("feel", "Feel", Icons.Default.Mood)
    object Play : Screen("play", "Play", Icons.Default.SportsEsports)
    object MyDay : Screen("my_day", "My Day", Icons.Default.EventNote)
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            SafeSpeakMobileApp()
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SafeSpeakMobileApp() {
    var isPaired by remember { mutableStateOf(false) }
    var pairedHost by remember { mutableStateOf<String?>("127.0.0.1") }
    var pairedPort by remember { mutableStateOf(8765) }

    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    val screens = listOf(
        Screen.Home,
        Screen.Talk,
        Screen.Feel,
        Screen.Play,
        Screen.MyDay
    )

    val primaryTeal = Color(0xFF0F766E)

    if (!isPaired) {
        PairingScreen(
            onPairedSuccess = { host, port ->
                pairedHost = host
                pairedPort = port
                isPaired = true
            }
        )
    } else {
        Scaffold(
            bottomBar = {
                NavigationBar(
                    containerColor = Color.White,
                    tonalElevation = 8.dp
                ) {
                    screens.forEach { screen ->
                        val selected = currentRoute == screen.route
                        NavigationBarItem(
                            icon = { Icon(screen.icon, contentDescription = screen.title) },
                            label = { Text(screen.title) },
                            selected = selected,
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = primaryTeal,
                                selectedTextColor = primaryTeal,
                                indicatorColor = Color(0xFFCCFBF1)
                            ),
                            onClick = {
                                if (currentRoute != screen.route) {
                                    navController.navigate(screen.route) {
                                        popUpTo(Screen.Home.route) { saveState = true }
                                        launchSingleTop = true
                                        restoreState = true
                                    }
                                }
                            }
                        )
                    }
                }
            }
        ) { paddingValues ->
            NavHost(
                navController = navController,
                startDestination = Screen.Home.route,
                modifier = Modifier
                    .fillMaxSize()
                    .padding(paddingValues)
            ) {
                composable(Screen.Home.route) {
                    HomeScreen(
                        onNavigateToTalk = { navController.navigate(Screen.Talk.route) },
                        onNavigateToFeel = { navController.navigate(Screen.Feel.route) },
                        onNavigateToPlay = { navController.navigate(Screen.Play.route) },
                        onNavigateToMyDay = { navController.navigate(Screen.MyDay.route) }
                    )
                }
                composable(Screen.Talk.route) {
                    TalkScreen(pairedHost = pairedHost, pairedPort = pairedPort)
                }
                composable(Screen.Feel.route) {
                    FeelScreen()
                }
                composable(Screen.Play.route) {
                    PlayScreen()
                }
                composable(Screen.MyDay.route) {
                    MyDayScreen()
                }
            }
        }
    }
}
