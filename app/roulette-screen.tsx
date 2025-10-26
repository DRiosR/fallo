import { LayeredAvatar } from '@/components/LayeredAvatar';
import { useAuth } from '@/contexts/AuthContext';
import { useAvatar } from '@/contexts/AvatarContext';
import { useGame } from '@/contexts/GameContext';
import { useServerConnection } from '@/contexts/ServerConnectionContext';
import { FontAwesome5 } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '../data/static/categories';
import { Category } from '../types/Category';


const { width, height } = Dimensions.get('window');

const USER_1 = {
  name: 'GRASSYOG',
  score: 1,
  avatar: 'G',
};
const USER_2 = {
  name: 'TESTUSER',
  score: 2,
  avatar: 'T',
};

// Convert categories to array for roulette
const categoryArray = Object.values(categories);
const ROULETTE_SIZE = 280;
const SEGMENT_ANGLE = 360 / categoryArray.length;

// Función para generar preguntas automáticamente
const generateQuestionsForCategory = (categoryId: string) => {
  const questions = [];
  
  switch (categoryId) {
    case 'suma':
    case 'sumas':
      for (let i = 0; i < 6; i++) {
        const a = Math.floor(Math.random() * 50) + 1;
        const b = Math.floor(Math.random() * 50) + 1;
        questions.push({
          id: `sum_${i}`,
          question: `${a} + ${b}`,
          answer: a + b,
          options: [a + b, a + b + 1, a + b - 1, a + b + 2]
        });
      }
      break;
    case 'resta':
    case 'restas':
      for (let i = 0; i < 6; i++) {
        const a = Math.floor(Math.random() * 50) + 20;
        const b = Math.floor(Math.random() * 20) + 1;
        questions.push({
          id: `sub_${i}`,
          question: `${a} - ${b}`,
          answer: a - b,
          options: [a - b, a - b + 1, a - b - 1, a - b + 2]
        });
      }
      break;
    case 'multiplicacion':
      for (let i = 0; i < 6; i++) {
        const a = Math.floor(Math.random() * 12) + 1;
        const b = Math.floor(Math.random() * 12) + 1;
        questions.push({
          id: `mul_${i}`,
          question: `${a} × ${b}`,
          answer: a * b,
          options: [a * b, a * b + 1, a * b - 1, a * b + 2]
        });
      }
      break;
    case 'division':
      for (let i = 0; i < 6; i++) {
        const b = Math.floor(Math.random() * 10) + 2;
        const answer = Math.floor(Math.random() * 12) + 1;
        const a = b * answer;
        questions.push({
          id: `div_${i}`,
          question: `${a} ÷ ${b} = ?`,
          answer: answer,
          options: [answer, answer + 1, answer - 1, answer + 2]
        });
      }
      break;
    case 'fracciones':
      for (let i = 0; i < 6; i++) {
        const numerator = Math.floor(Math.random() * 10) + 1;
        const denominator = Math.floor(Math.random() * 10) + 2;
        const answer = Math.round((numerator / denominator) * 100) / 100;
        questions.push({
          id: `frac_${i}`,
          question: `${numerator}/${denominator} = ?`,
          answer: answer,
          options: [answer, answer + 0.1, answer - 0.1, answer + 0.2]
        });
      }
      break;
    case 'combinada':
    case 'totalin':
      // Generar preguntas mixtas
      for (let i = 0; i < 6; i++) {
        const categories = ['suma', 'resta', 'multiplicacion', 'division'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        
        let question;
        switch (randomCategory) {
          case 'suma':
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * 20) + 1;
            question = {
              id: `mix_sum_${i}`,
              question: `${a} + ${b} = ?`,
              answer: a + b,
              options: [a + b, a + b + 1, a + b - 1, a + b + 2]
            };
            break;
          case 'resta':
            const c = Math.floor(Math.random() * 20) + 10;
            const d = Math.floor(Math.random() * 10) + 1;
            question = {
              id: `mix_sub_${i}`,
              question: `${c} - ${d} = ?`,
              answer: c - d,
              options: [c - d, c - d + 1, c - d - 1, c - d + 2]
            };
            break;
          case 'multiplicacion':
            const e = Math.floor(Math.random() * 10) + 1;
            const f = Math.floor(Math.random() * 10) + 1;
            question = {
              id: `mix_mul_${i}`,
              question: `${e} × ${f} = ?`,
              answer: e * f,
              options: [e * f, e * f + 1, e * f - 1, e * f + 2]
            };
            break;
          case 'division':
            const g = Math.floor(Math.random() * 8) + 2;
            const h = Math.floor(Math.random() * 8) + 1;
            const answer = h;
            const dividend = g * h;
            question = {
              id: `mix_div_${i}`,
              question: `${dividend} ÷ ${g} = ?`,
              answer: answer,
              options: [answer, answer + 1, answer - 1, answer + 2]
            };
            break;
        }
        questions.push(question);
      }
      break;
    default:
      // Generar preguntas mixtas
      for (let i = 0; i < 6; i++) {
        const a = Math.floor(Math.random() * 20) + 1;
        const b = Math.floor(Math.random() * 20) + 1;
        questions.push({
          id: `mix_${i}`,
          question: `${a} + ${b} = ?`,
          answer: a + b,
          options: [a + b, a + b + 1, a + b - 1, a + b + 2]
        });
      }
  }
  
  return questions;
};

export default function RouletteScreen() {
  const [fontsLoaded] = useFonts({
    Digitalt: require('../assets/fonts/Digitalt.otf'),
    'Gilroy-Black': require('../assets/fonts/Gilroy-Black.ttf'),
  });

  const params = useLocalSearchParams();
  const categoryId = params.categoryId as string;
  const bgColor1 = params.bgColor1 as string || '#8b5cf6';
  const bgColor2 = params.bgColor2 as string || '#a855f7';
  const questionsParam = params.questions as string;
  const matchId = params.matchId as string;
  const matchDataParam = params.matchData as string;
  
  // Parse match data if available
  const matchData = matchDataParam ? JSON.parse(matchDataParam) : null;
  
  const { gameState, setCategory, setQuestions } = useGame();
  const { user } = useAuth();
  const { avatar: userAvatar } = useAvatar();
  
  // Get opponent data from match data
  const getOpponent = () => {
    if (!matchData || !user?.id) return null;
    
    const opponent = matchData.users.find((player: any) => player.id !== user.id);
    return opponent;
  };
  
  const opponent = getOpponent();
  
  // Server connection for online mode
  const {
    isConnected,
    roundData,
    startGame,
    sendMessage
  } = useServerConnection();
  
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isOnlineModeState, setIsOnlineModeState] = useState(false);
  const [hasAutoSpun, setHasAutoSpun] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [bothPlayersReady, setBothPlayersReady] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  // Check if we're in online mode and wait for both players to be ready
  useEffect(() => {
    console.log('🎰 Roulette screen useEffect triggered');
    console.log('🎰 categoryId:', categoryId);
    console.log('🎰 questionsParam:', questionsParam ? 'Present' : 'Missing');
    console.log('🎰 matchId:', matchId);
    console.log('🎰 matchData:', matchData ? 'Present' : 'Missing');
    
    if (matchData) {
      console.log('🎰 Online mode - waiting for both players to be ready');
      setIsOnlineModeState(true);
    } else {
      console.log('🎰 Offline mode - spinning immediately');
      setIsOnlineModeState(false);
      
      // En modo offline, girar inmediatamente
      setTimeout(() => {
        const randomCategory = categoryArray[Math.floor(Math.random() * categoryArray.length)];
        spinToCategory(randomCategory);
      }, 1000);
    }
  }, [categoryId, questionsParam, matchData]);

  // Handle Socket.IO player-found event (when server sends category)
  useEffect(() => {
    if (matchData && !bothPlayersReady && !hasAutoSpun) {
      console.log('🎰 Received player-found from server:', JSON.stringify(matchData, null, 2));
      console.log('🎰 matchData.selectedCategory:', matchData.selectedCategory);
      
      // Check if selectedCategory exists
      if (!matchData.selectedCategory) {
        console.error('🎰 ERROR: No selectedCategory received from server');
        console.error('🎰 matchData keys:', Object.keys(matchData));
        return;
      }
      
      // Map server category ID to local category ID
      const serverCategory = matchData.selectedCategory;
      const categoryIdMap: Record<string, string> = {
        'sumas': 'suma',
        'restas': 'resta', 
        'multiplicacion': 'multiplicacion',
        'division': 'division',
        'fracciones': 'fracciones',
        'totalin': 'combinada',
        'combinada': 'combinada'
      };
      
      const localCategoryId = categoryIdMap[serverCategory.id] || serverCategory.id;
      const localCategory = categories[localCategoryId];
      
      if (!localCategory) {
        console.error('🎰 ERROR: Category not found:', serverCategory.id, 'mapped to:', localCategoryId);
        return;
      }
      
      const fullCategory: Category = {
        id: localCategory.id,
        displayName: localCategory.displayName,
        mascotName: localCategory.mascotName,
        bgColor1: localCategory.bgColor1,
        bgColor2: localCategory.bgColor2
      };
      
      console.log('🎰 Using server category:', fullCategory.displayName, 'with ID:', fullCategory.id);
      
      setBothPlayersReady(true);
      setHasAutoSpun(true);
      
      // Auto-spin to the category received from server (sin preguntas, las recibiremos en round-started)
      setTimeout(() => {
        console.log('🎰 Starting auto-spin to server category:', fullCategory.displayName);
        spinToCategory(fullCategory, []); // Sin preguntas por ahora
      }, 500);
    }
  }, [matchData, bothPlayersReady, hasAutoSpun]);

  // Handle round-started event (when server sends questions)
  useEffect(() => {
    if (roundData && roundData.exercises && roundData.exercises.length > 0) {
      console.log('🎰 Received round-started from server:', JSON.stringify(roundData, null, 2));
      console.log('🎰 roundData.exercises:', roundData.exercises.length, 'questions');
      
      // Set the questions for the current category
      setQuestions(roundData.exercises);
      
      // Navigate to quiz screen after a short delay
      setTimeout(() => {
        console.log('🎰 Navigating to quiz screen with server questions');
        router.push({
          pathname: '/quiz-screen',
          params: {
            categoryId: roundData.category.id,
            questions: JSON.stringify(roundData.exercises),
            matchId: matchId,
            isOnlineMode: 'true'
          }
        });
      }, 1000);
    }
  }, [roundData]);

  // Timeout de seguridad para navegación automática
  useEffect(() => {
    if (selectedCategory && !roundData) {
      console.log('🎰 Setting up safety timeout for navigation');
      const safetyTimeout = setTimeout(() => {
        console.log('🎰 Safety timeout triggered - navigating with local questions');
        
        // Generar preguntas localmente como fallback
        const localQuestions = generateQuestionsForCategory(selectedCategory.id);
        setQuestions(localQuestions);
        
        // Navegar con preguntas locales
        router.push({
          pathname: '/quiz-screen',
          params: {
            categoryId: selectedCategory.id,
            bgColor1: selectedCategory.bgColor1,
            bgColor2: selectedCategory.bgColor2,
            questions: JSON.stringify(localQuestions),
            matchId: matchId || '',
            matchData: matchData ? JSON.stringify(matchData) : '',
            isOnlineMode: matchData ? 'true' : 'false'
          }
        });
      }, 5000); // 5 segundos de timeout
      
      return () => clearTimeout(safetyTimeout);
    }
  }, [selectedCategory, roundData]);

  const spinToCategory = (targetCategory: Category, questionsToUse?: any[]) => {
    console.log('🎰 spinToCategory called for:', targetCategory.displayName);
    console.log('🎰 isSpinning:', isSpinning);
    console.log('🎰 questionsToUse length:', questionsToUse?.length || 0);
    
    if (isSpinning) {
      console.log('🎰 Already spinning, returning');
      return;
    }
    
    // Use passed questions (from server) or empty array if none
    let questions = questionsToUse || [];
    
    console.log('🎰 Final questions to use:', questions.length, 'questions');

    const targetIndex = categoryArray.findIndex(cat => cat.id === targetCategory.id);
    console.log('🎰 Target index:', targetIndex);
    
    // Calculate target rotation
    const targetAngle = 360 - (targetIndex * SEGMENT_ANGLE) + (SEGMENT_ANGLE / 2);
    const spins = 5; // Number of full rotations
    const finalRotation = spins * 360 + targetAngle;
    console.log('🎰 Final rotation:', finalRotation);

    setIsSpinning(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Roulette spin animation (más rápida y dinámica)
    Animated.timing(rotateAnim, {
      toValue: finalRotation,
      duration: 2000, // Reducido de 3000ms a 2000ms para mayor dinamismo
      useNativeDriver: true,
    }).start(() => {
      console.log('🎰 Animation completed, setting selected category');
      setSelectedCategory(targetCategory);
      setIsSpinning(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

      // Set up the game with the selected category and questions
      setCategory(targetCategory);
      
      if (questions.length > 0) {
        console.log('🎰 Using questions from server/local generation');
        setQuestions(questions);
      } else if (questionsParam) {
        console.log('🎰 Using questions from params');
        const parsedQuestions = JSON.parse(questionsParam);
        setQuestions(parsedQuestions);
      }

      // If we have questions, navigate to quiz screen
      if (questions.length > 0) {
        console.log('🎰 Navigating to quiz screen with questions');
        setTimeout(() => {
          router.push({
            pathname: '/quiz-screen',
            params: {
              categoryId: targetCategory.id,
              bgColor1: targetCategory.bgColor1,
              bgColor2: targetCategory.bgColor2,
              questions: JSON.stringify(questions),
              matchId: matchId || '',
              matchData: matchData ? JSON.stringify(matchData) : ''
            }
          });
        }, 1000);
      } else if (questionsParam) {
        console.log('🎰 Navigating to quiz screen with param questions');
        setTimeout(() => {
          router.push({
            pathname: '/quiz-screen',
            params: {
              categoryId: targetCategory.id,
              bgColor1: targetCategory.bgColor1,
              bgColor2: targetCategory.bgColor2,
              questions: questionsParam,
              matchId: matchId || '',
              matchData: matchData ? JSON.stringify(matchData) : ''
            }
          });
        }, 1000);
      } else {
        console.log('🎰 No questions available, generating questions locally');
        // Generar preguntas localmente si no hay del servidor
        const localQuestions = generateQuestionsForCategory(targetCategory.id);
        setQuestions(localQuestions);
        
        // Navegar con las preguntas generadas localmente
        setTimeout(() => {
          router.push({
            pathname: '/quiz-screen',
            params: {
              categoryId: targetCategory.id,
              bgColor1: targetCategory.bgColor1,
              bgColor2: targetCategory.bgColor2,
              questions: JSON.stringify(localQuestions),
              matchId: matchId || '',
              matchData: matchData ? JSON.stringify(matchData) : '',
              isOnlineMode: matchData ? 'true' : 'false'
            }
          });
        }, 1000);
      }
    });
  };


  const spinRoulette = () => {
    if (isSpinning) return;

    // For offline mode, use random category
    const targetCategory = categoryArray[Math.floor(Math.random() * categoryArray.length)];
    
    // Button animation
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    spinToCategory(targetCategory);
  };


  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const spin = rotateAnim.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

   return (
    <View style={styles.container}>
      <LinearGradient colors={[bgColor1, bgColor2]} style={styles.gradientBackground} />
    {/* SafeArea wrapper for all visible content */}
    <SafeAreaView style={{ flex: 1 }}>
      {/* Competitive Header */}
      <View style={styles.headerContainer}>
        <View style={styles.competitiveHeader}>
          {/* Player 1 */}
          <View style={styles.playerSection}>
            <View style={styles.playerRow}>
              <View style={styles.avatarEmojiContainer}>
                <LayeredAvatar avatar={userAvatar} size={35} />
              </View>
              <View style={styles.playerInfo}>
                <Text style={[styles.playerName, { fontFamily: 'Digitalt' }]}>
                  {user?.username || USER_1.name}
                </Text>
                <Text style={[styles.playerScore, { fontFamily: 'Digitalt' }]}>
                  {USER_1.score.toString().padStart(2, '0')}
                </Text>
              </View>
            </View>
          </View>

          {/* Player 2 */}
          <View style={styles.playerSection}>
            <View style={styles.playerRow}>
              <View style={styles.avatarEmojiContainer}>
                <LayeredAvatar avatar={opponent?.avatar || userAvatar} size={35} />
              </View>
              <View style={styles.playerInfo}>
                <Text style={[styles.playerName, { fontFamily: 'Digitalt' }]}>
                  {opponent?.username || USER_2.name}
                </Text>
                <Text style={[styles.playerScore, { fontFamily: 'Digitalt' }]}>
                  {USER_2.score.toString().padStart(2, '0')}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* Roulette Container */}
        <View style={styles.rouletteContainer}>
          <Animated.View
            style={[styles.rouletteWheel, { transform: [{ rotate: spin }] }]}
          >
            <Image
              source={require('../assets/images/competitive/1v1_roulette.png')}
              style={styles.rouletteImage}
              resizeMode="contain"
            />
          </Animated.View>

          {/* Center Circle */}
          <View style={styles.centerCircle}>
            <FontAwesome5 name="lightbulb" size={20} color="#000" />
          </View>

          {/* Pointer */}
          <View style={styles.pointer}>
            <View style={styles.pointerCircle} />
          </View>
        </View>

        {/* Selected Category */}
        {selectedCategory && (
          <View
            style={[
              styles.selectedCategoryContainer,
              { backgroundColor: selectedCategory.bgColor1 },
            ]}
          >
            <Text style={[styles.selectedCategoryText, { fontFamily: 'Digitalt' }]}>
              ¡{selectedCategory.displayName.toUpperCase()}!
            </Text>
          </View>
        )}

        {/* Botón de emergencia para continuar manualmente */}
        {selectedCategory && (
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => {
              console.log('🎰 Manual continue button pressed');
              const localQuestions = generateQuestionsForCategory(selectedCategory.id);
              setQuestions(localQuestions);
              
              router.push({
                pathname: '/quiz-screen',
                params: {
                  categoryId: selectedCategory.id,
                  bgColor1: selectedCategory.bgColor1,
                  bgColor2: selectedCategory.bgColor2,
                  questions: JSON.stringify(localQuestions),
                  matchId: matchId || '',
                  matchData: matchData ? JSON.stringify(matchData) : '',
                  isOnlineMode: matchData ? 'true' : 'false'
                }
              });
            }}
          >
            <LinearGradient
              colors={['#10b981', '#059669']}
              style={styles.continueButtonGradient}
            >
              <Text style={[styles.continueButtonText, { fontFamily: 'Digitalt' }]}>
                CONTINUAR
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: height,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 0,
  },
  safeAreaHeader: {
    backgroundColor: 'transparent',
  },
  competitiveHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 20,
    paddingHorizontal: 30,
  },
  playerSection: {
    alignItems: 'flex-start',
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  playerInfo: {
    alignItems: 'flex-start',
  },
  avatarEmoji: {
    fontSize: 32,
    backgroundColor: '#4f46e5',
    borderRadius: 20,
    width: 40,
    height: 40,
    textAlign: 'center',
    lineHeight: 40,
  },
  avatarEmojiContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  playerName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  playerScore: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingTop: 120, // Reduced to move content up
    justifyContent: 'space-around',
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 20,
  },
  rouletteContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rouletteWheel: {
    width: ROULETTE_SIZE,
    height: ROULETTE_SIZE,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rouletteImage: {
    width: ROULETTE_SIZE,
    height: ROULETTE_SIZE,
  },
  centerCircle: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f8d7da',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#000',
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  pointer: {
    position: 'absolute',
    bottom: -15,
    alignItems: 'center',
  },
  pointerCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ffd700',
    borderWidth: 3,
    borderColor: '#ff8c00',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  selectedCategoryContainer: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginVertical: 20,
  },
  selectedCategoryText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  spinButtonContainer: {
    borderRadius: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  spinButton: {
    paddingHorizontal: 50,
    paddingVertical: 20,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  continueButton: {
    borderRadius: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    marginTop: 20,
  },
  continueButtonGradient: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
