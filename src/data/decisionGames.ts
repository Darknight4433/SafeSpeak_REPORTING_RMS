import { DecisionGame } from '@/types/safespeak';

export const DECISION_GAMES: DecisionGame[] = [
  {
    id: 'unexpected_argument',
    title: 'The Unexpected Argument',
    subtitle: 'Navigating Friendship & Resolving Misunderstandings',
    category: 'conflict',
    description: 'During lunch break, your best friend Leo sits at another table and looks visibly upset with you after seeing a group text.',
    durationMinutes: 4,
    badge: {
      name: 'Peace Builder',
      icon: '🤝',
      description: 'Handled friendship tension with patience and active listening.'
    },
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        situation: 'You walk into the cafeteria with your lunch tray. Leo is sitting alone at a corner table with his arms crossed. When you wave, he quickly looks down at his phone.',
        dialogue: 'Leo whispers: "I guess you talk behind people\'s backs now."',
        choices: [
          {
            id: 'c1',
            text: 'Walk over calmly and ask: "Hey Leo, what did you see? Can we talk about it?"',
            nextNodeId: 'calm_approach',
            feedback: 'Approaching with curiosity rather than defensiveness keeps the door open.',
            growthCategory: 'communication'
          },
          {
            id: 'c2',
            text: 'Feel stung, snap back: "What is your problem? I didn\'t do anything!"',
            nextNodeId: 'defensive_approach',
            feedback: 'Snapping back makes both of you defensive and turns confusion into an argument.',
            growthCategory: 'self_control'
          },
          {
            id: 'c3',
            text: 'Ignore him, walk to another table, and decide never to talk to him again.',
            nextNodeId: 'avoidance_approach',
            feedback: 'Withdrawing without checking facts lets misunderstandings grow bigger.',
            growthCategory: 'courage'
          }
        ]
      },
      calm_approach: {
        id: 'calm_approach',
        situation: 'Leo slides his phone toward you. It shows a cropped screenshot from a group chat where your name is shown saying "Nobody likes working with him anyway."',
        dialogue: 'Leo says: "Explain this then."',
        choices: [
          {
            id: 'c1_1',
            text: 'Show him your full chat history showing you were talking about a video game boss, not him.',
            nextNodeId: 'truth_revealed',
            feedback: 'Clear, gentle proof helps Leo realize someone shared an out-of-context snippet.',
            growthCategory: 'reflection'
          },
          {
            id: 'c1_2',
            text: 'Say: "I understand why you felt hurt reading that. But that was about the raid boss in Minecraft, Leo. Look at the full screen."',
            nextNodeId: 'empathy_first',
            feedback: 'Validating his feelings first before explaining prevents him from feeling foolish.',
            growthCategory: 'empathy'
          }
        ]
      },
      defensive_approach: {
        id: 'defensive_approach',
        situation: 'Other students at nearby tables look over. Leo slams his phone on the table. Both of your heart rates are up.',
        dialogue: 'Leo shouts: "Fine! Just go away!"',
        choices: [
          {
            id: 'c2_1',
            text: 'Take a deep breath (4-second pause), lower your voice, and say: "I’m sorry for yelling. Let me sit down and listen."',
            nextNodeId: 'de_escalate',
            feedback: 'Pausing and owning your reaction de-escalates the tension immediately.',
            growthCategory: 'self_control'
          },
          {
            id: 'c2_2',
            text: 'Storm out of the cafeteria in anger.',
            nextNodeId: 'storm_out',
            feedback: 'Storming out leaves everyone upset and unresolved.',
            growthCategory: 'reflection'
          }
        ]
      },
      avoidance_approach: {
        id: 'avoidance_approach',
        situation: 'You sit alone for the rest of lunch. Your stomach feels heavy and you cannot focus during your afternoon class.',
        choices: [
          {
            id: 'c3_1',
            text: 'After school, send Leo a gentle note: "I value our friendship. Can we talk about what happened at lunch?"',
            nextNodeId: 'repair_relationship',
            feedback: 'It takes courage to reach out when feelings are hurt, but repair is always possible.',
            growthCategory: 'courage'
          },
          {
            id: 'c3_2',
            text: 'Talk with SafeSpeak AI to sort through your emotions before deciding what to say.',
            nextNodeId: 'talk_to_ai',
            feedback: 'Reflecting with a supportive companion helps clarify your thoughts.',
            growthCategory: 'reflection'
          }
        ]
      },
      empathy_first: {
        id: 'empathy_first',
        situation: 'Leo looks at the full chat on your phone and realizes the misunderstanding. His shoulders drop and he sighs with relief.',
        dialogue: 'Leo smiles faintly: "Man, I was so mad all morning. I should have asked you first instead of assuming the worst."',
        choices: [
          {
            id: 'c_end1',
            text: 'Say: "I get it, that looked bad. I’m just glad we talked it out."',
            nextNodeId: 'resolution_good',
            feedback: 'Healthy friendships grow stronger through resolved conflict.',
            growthCategory: 'empathy'
          }
        ]
      },
      truth_revealed: {
        id: 'truth_revealed',
        situation: 'Leo reads the timestamps and laughs sheepishly. He apologizes for jumping to conclusions.',
        choices: [
          {
            id: 'c_end2',
            text: 'Sit down, share your fries, and plan your after-school hangout.',
            nextNodeId: 'resolution_good',
            feedback: 'You saved a valuable friendship with clear facts and patience.',
            growthCategory: 'communication'
          }
        ]
      },
      de_escalate: {
        id: 'de_escalate',
        situation: 'Leo notices you softened your tone. He takes a breath and shows you the cropped message. You calmly clarify the misunderstanding.',
        choices: [
          {
            id: 'c_end3',
            text: 'Agree that next time either of you hears something weird, you will ask directly first.',
            nextNodeId: 'resolution_good',
            feedback: 'Setting healthy communication rules prevents future friction.',
            growthCategory: 'communication'
          }
        ]
      },
      storm_out: {
        id: 'storm_out',
        situation: 'You walk down the hallway with tears of anger. SafeSpeak AI companion vibrates with a gentle reminder: "Take three deep breaths. You are safe."',
        choices: [
          {
            id: 'c_end4',
            text: 'Do the 4-4-4 breathing exercise and plan to talk to the school counselor or Leo tomorrow.',
            nextNodeId: 'resolution_learning',
            feedback: 'Every difficult day is a chance to learn self-regulation.',
            growthCategory: 'reflection'
          }
        ]
      },
      repair_relationship: {
        id: 'repair_relationship',
        situation: 'Leo replies 10 minutes later: "Thanks for texting. Let\'s talk at the locker." You both clear the air.',
        choices: [
          {
            id: 'c_end5',
            text: 'Acknowledge the win in your daily reflection journal.',
            nextNodeId: 'resolution_good',
            feedback: 'Great job choosing connection over stubbornness!',
            growthCategory: 'courage'
          }
        ]
      },
      talk_to_ai: {
        id: 'talk_to_ai',
        situation: 'In SafeSpeak Talk tab, the AI helps you phrase what you want to say to Leo without feeling anxious.',
        choices: [
          {
            id: 'c_end6',
            text: 'Send the clear, gentle message tomorrow morning.',
            nextNodeId: 'resolution_good',
            feedback: 'Using SafeSpeak companion as a practice partner builds real-life confidence.',
            growthCategory: 'communication'
          }
        ]
      },
      resolution_good: {
        id: 'resolution_good',
        situation: '🎉 Success! You protected your friendship through mature communication and patience. You unlocked the "Peace Builder" badge!',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'Next time someone misunderstands you, what is one thing you can do to keep the conversation calm?'
      },
      resolution_learning: {
        id: 'resolution_learning',
        situation: '🌱 Growth Opportunity. Conflict can be scary, but learning to pause and breathe protects your peace. You completed this scenario!',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'What physical sensations tell you that your anger is rising before you speak?'
      }
    }
  },
  {
    id: 'peer_pressure_boundaries',
    title: 'The Party Invitation',
    subtitle: 'Healthy Boundaries & Saying "No" Without Fear',
    category: 'peer_pressure',
    description: 'A group of older kids invites you to hang out behind the bleachers during the sports festival, and they are passing around prohibited vapes and pills.',
    durationMinutes: 4,
    badge: {
      name: 'Shield of Wisdom',
      icon: '🛡️',
      description: 'Stood firm in your recovery and personal boundaries under social pressure.'
    },
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        situation: 'Marcus, who is popular, winks and beckons you over behind the gymnasium bleachers where the teachers cannot see. "Hey, come here, we have some special flavors. Don\'t be boring."',
        choices: [
          {
            id: 'c1',
            text: 'Use the "Exit Plan": "I promised my coach/counselor I would help with timing the 400m race. Catch you later!"',
            nextNodeId: 'clean_exit',
            feedback: 'Having a ready-made polite exit strategy gives you an easy out without sparking a debate.',
            growthCategory: 'self_control'
          },
          {
            id: 'c2',
            text: 'Say clearly and firmly: "No thanks, I\'m staying clean. That\'s not for me."',
            nextNodeId: 'firm_no',
            feedback: 'Direct honesty builds immense self-respect and sets clear boundaries.',
            growthCategory: 'courage'
          },
          {
            id: 'c3',
            text: 'Hesitate, feeling anxious that they will call you names if you walk away.',
            nextNodeId: 'hesitation',
            feedback: 'Hesitation is normal when you want to belong, but your health and recovery come first.',
            growthCategory: 'reflection'
          }
        ]
      },
      clean_exit: {
        id: 'clean_exit',
        situation: 'Marcus shrugs: "Alright, good luck with track." You jog over to the open field where your other teammates are cheering in the sunshine.',
        choices: [
          {
            id: 'c1_next',
            text: 'Log your successful boundary choice in SafeSpeak routine rewards.',
            nextNodeId: 'success_exit',
            feedback: 'Celebrating every boundary choice reinforces your resilience.',
            growthCategory: 'reflection'
          }
        ]
      },
      firm_no: {
        id: 'firm_no',
        situation: 'Another kid at the bleachers laughs, but Marcus nods with surprising respect: "Respect. Do your thing." You turn and walk toward the main stands.',
        choices: [
          {
            id: 'c2_next',
            text: 'Feel the pride of staying true to yourself.',
            nextNodeId: 'success_exit',
            feedback: 'Real friends and mature people respect someone who knows their limits.',
            growthCategory: 'courage'
          }
        ]
      },
      hesitation: {
        id: 'hesitation',
        situation: 'Marcus holds out a device toward you. Your heart pounds. You remember how hard you and your counselor worked to get you back home and healthy.',
        choices: [
          {
            id: 'c3_1',
            text: 'Tap your pocket where your phone is, pull out your SafeSpeak Support button, and say: "My ride is here, gotta run!"',
            nextNodeId: 'safe_escape',
            feedback: 'Using your phone or support plan as a shield works every time.',
            growthCategory: 'self_control'
          },
          {
            id: 'c3_2',
            text: 'Walk over to the bleachers anyway to take a look.',
            nextNodeId: 'risky_zone',
            feedback: 'Putting yourself in danger zones makes temptation much harder to resist.',
            growthCategory: 'reflection'
          }
        ]
      },
      safe_escape: {
        id: 'safe_escape',
        situation: 'You walk swiftly away into the crowded, well-lit cafeteria and sit with trusted friends. Your phone shows your SafeSpeak milestone: 45 Days Strong.',
        choices: [
          {
            id: 'c_end_safe',
            text: 'Complete the reflection and claim your "Shield of Wisdom" badge.',
            nextNodeId: 'success_exit',
            feedback: 'You protected your future in a critical moment.',
            growthCategory: 'courage'
          }
        ]
      },
      risky_zone: {
        id: 'risky_zone',
        situation: 'A teacher turns the corner with a walkie-talkie! Everyone scrambles. You realize how close you were to getting in trouble and jeopardizing your reintegration.',
        choices: [
          {
            id: 'c_learn',
            text: 'Decide right now to talk honestly with your counselor about high-risk situations like this.',
            nextNodeId: 'learning_exit',
            feedback: 'Being honest about close calls with your counselor is what keeps you safe and supported.',
            growthCategory: 'reflection'
          }
        ]
      },
      success_exit: {
        id: 'success_exit',
        situation: '🎉 Outstanding! You successfully defended your boundaries and protected your progress. Badge "Shield of Wisdom" awarded!',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'What is your favorite go-to sentence when someone offers you something you want to refuse?'
      },
      learning_exit: {
        id: 'learning_exit',
        situation: '🌱 Wise Recovery. Recognizing the danger and choosing to communicate with your counselor helps keep your support circle strong.',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'Who is one trusted adult you can call when you feel trapped in an uncomfortable social situation?'
      }
    }
  },
  {
    id: 'team_challenge',
    title: 'The Team Science Challenge',
    subtitle: 'Cooperation, Inclusion & Speaking Up',
    category: 'communication',
    description: 'You are assigned to a group of four for the annual bridge-building science challenge. Two team members dominate the ideas and ignore your suggestions.',
    durationMinutes: 4,
    badge: {
      name: 'Team Harmonizer',
      icon: '🏆',
      description: 'Helped your team collaborate effectively and ensured every voice mattered.'
    },
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        situation: 'Priya and Jay are rapidly stacking the balsa wood sticks, arguing over whose design is faster. They have not asked you or Sam (who is shy) for any input.',
        choices: [
          {
            id: 'c1',
            text: 'Speak up positively: "Hey guys, both designs have strengths! Jay, your base is sturdy, and Priya, your arch holds weight. Can Sam test the joints while I measure the spans?"',
            nextNodeId: 'collaborative_solution',
            feedback: 'Combining ideas rather than choosing one person makes everyone feel respected.',
            growthCategory: 'communication'
          },
          {
            id: 'c2',
            text: 'Fold your arms and let them fail on their own since they didn\'t ask you.',
            nextNodeId: 'silent_retreat',
            feedback: 'Checked-out silence hurts the whole group including your own learning.',
            growthCategory: 'reflection'
          }
        ]
      },
      collaborative_solution: {
        id: 'collaborative_solution',
        situation: 'Jay stops and looks at Priya. "Actually... yeah. If we combine them, the bridge won\'t buckle under the weight!" Sam smiles and offers to mix the wood glue.',
        choices: [
          {
            id: 'c1_end',
            text: 'Work together through the period. When the weights are placed, your bridge holds 15 kg!',
            nextNodeId: 'team_win',
            feedback: 'True leadership is bringing out the best in the entire team.',
            growthCategory: 'communication'
          }
        ]
      },
      silent_retreat: {
        id: 'silent_retreat',
        situation: 'The bridge collapses under 2 kg because the joints weren\'t tested. The whole team receives a low mark.',
        choices: [
          {
            id: 'c2_end',
            text: 'Realize that your voice and skills mattered, and resolve to speak up next time.',
            nextNodeId: 'team_learn',
            feedback: 'Your ideas are valuable; sharing them helps everyone succeed.',
            growthCategory: 'reflection'
          }
        ]
      },
      team_win: {
        id: 'team_win',
        situation: '🎉 Outstanding teamwork! Your group earned the highest stability rating in the class. Badge "Team Harmonizer" earned!',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'How can you encourage a quieter teammate to share their ideas in group work?'
      },
      team_learn: {
        id: 'team_learn',
        situation: '🌱 Growth lesson. You don\'t have to be the loudest in the room to be a vital part of the team.',
        choices: [],
        isEnding: true,
        reflectionQuestion: 'What holds you back from speaking up when you know a good solution?'
      }
    }
  }
];
