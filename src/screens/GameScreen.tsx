import React, {useState, useCallback, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import {RootStackParamList} from '../navigation/AppNavigator';
import {cities} from '../data/cities';
import {getRandomPair, checkAnswer, getHigherCity} from '../utils/gameLogic';

type GameScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Game'
>;
type GameScreenRouteProp = RouteProp<RootStackParamList, 'Game'>;

interface Props {
  navigation: GameScreenNavigationProp;
  route: GameScreenRouteProp;
}

type CardState = 'neutral' | 'correct' | 'wrong';

const Card: React.FC<{
  name: string;
  state: string;
  stateValue: CardState;
  onPress: () => void;
  disabled: boolean;
}> = ({name, state, stateValue, onPress, disabled}) => {
  const bgColor =
    stateValue === 'correct'
      ? '#238636'
      : stateValue === 'wrong'
      ? '#DA3633'
      : '#161B22';
  const borderColor =
    stateValue === 'correct'
      ? '#2EA043'
      : stateValue === 'wrong'
      ? '#F85149'
      : '#30363D';

  return (
    <TouchableOpacity
      style={[styles.card, {backgroundColor: bgColor, borderColor}]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      delayPressIn={0}>
      <Text style={styles.cardState}>{state}</Text>
      <Text style={styles.cardName}>{name}</Text>
    </TouchableOpacity>
  );
};

const GameScreen: React.FC<Props> = ({navigation}) => {
  const [cityA, setCityA] = useState(cities[0]);
  const [cityB, setCityB] = useState(cities[1]);
  const [streak, setStreak] = useState(0);
  const [cardAState, setCardAState] = useState<CardState>('neutral');
  const [cardBState, setCardBState] = useState<CardState>('neutral');
  const [disabled, setDisabled] = useState(false);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    const pair = getRandomPair(cities);
    setCityA(pair.cityA);
    setCityB(pair.cityB);
    return () => {
      isMounted.current = false;
    };
  }, []);

  const triggerHaptic = useCallback(() => {
    if (Platform.OS === 'ios') {
      ReactNativeHapticFeedback.trigger('impactMedium', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: false,
      });
    }
  }, []);

  const advanceGame = useCallback(() => {
    const pair = getRandomPair(cities);
    if (isMounted.current) {
      setCityA(pair.cityA);
      setCityB(pair.cityB);
      setCardAState('neutral');
      setCardBState('neutral');
      setDisabled(false);
    }
  }, []);

  const handleCardPress = useCallback(
    (selected: 'A' | 'B') => {
      if (disabled) return;
      setDisabled(true);
      triggerHaptic();

      const higher = getHigherCity(cityA, cityB);
      const isCorrect = checkAnswer(cityA, cityB, selected);

      if (isCorrect) {
        if (selected === 'A') {
          setCardAState('correct');
        } else {
          setCardBState('correct');
        }
        setStreak(s => s + 1);
        setTimeout(() => {
          if (isMounted.current) advanceGame();
        }, 600);
      } else {
        if (selected === 'A') {
          setCardAState('wrong');
        } else {
          setCardBState('wrong');
        }
        // Show the correct answer
        setTimeout(() => {
          if (higher === 'A') {
            setCardAState('correct');
          } else {
            setCardBState('correct');
          }
        }, 400);
        setTimeout(() => {
          if (isMounted.current) {
            navigation.replace('GameOver', {streak, isNewHighScore: false});
          }
        }, 1200);
      }
    },
    [cityA, cityB, disabled, streak, advanceGame, navigation, triggerHaptic],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.questionText}>Which is HIGHER?</Text>
        <View style={styles.streakBadge}>
          <Text style={styles.streakLabel}>STREAK</Text>
          <Text style={styles.streakValue}>{streak}</Text>
        </View>
      </View>

      <View style={styles.cardsContainer}>
        <Card
          name={cityA.name}
          state={cityA.state}
          stateValue={cardAState}
          onPress={() => handleCardPress('A')}
          disabled={disabled}
        />
        <Card
          name={cityB.name}
          state={cityB.state}
          stateValue={cardBState}
          onPress={() => handleCardPress('B')}
          disabled={disabled}
        />
      </View>

      <Text style={styles.hint}>Population of each city</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  questionText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  streakBadge: {
    alignItems: 'center',
  },
  streakLabel: {
    fontSize: 10,
    color: '#8B949E',
    letterSpacing: 2,
    fontWeight: '600',
  },
  streakValue: {
    fontSize: 32,
    fontWeight: '900',
    color: '#F0883E',
  },
  cardsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 16,
  },
  card: {
    flex: 1,
    maxWidth: '46%',
    aspectRatio: 0.75,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  cardState: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B949E',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  cardName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 8,
  },
  hint: {
    fontSize: 12,
    color: '#484F58',
    textAlign: 'center',
    paddingBottom: 40,
    letterSpacing: 1,
  },
});

export default GameScreen;
