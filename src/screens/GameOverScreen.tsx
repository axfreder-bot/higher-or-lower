import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, StatusBar} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import Share from 'react-native-share';
import {RootStackParamList} from '../navigation/AppNavigator';
import {updateHighScoreIfNeeded, getHighScore} from '../utils/storage';

type GameOverScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'GameOver'
>;
type GameOverScreenRouteProp = RouteProp<RootStackParamList, 'GameOver'>;

interface Props {
  navigation: GameOverScreenNavigationProp;
  route: GameOverScreenRouteProp;
}

const GameOverScreen: React.FC<Props> = ({navigation, route}) => {
  const {streak: finalStreak} = route.params;
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const newHigh = updateHighScoreIfNeeded(finalStreak);
    setIsNewHighScore(newHigh);
    if (newHigh) {
      setHighScore(finalStreak);
    } else {
      setHighScore(getHighScore());
    }
  }, [finalStreak]);

  const handleShare = async () => {
    try {
      await Share.open({
        title: 'Higher or Lower?',
        message: `I got ${finalStreak} in a row on Higher or Lower! Think you're smarter? higherorlower.app`,
      });
    } catch (error) {
      // User cancelled or share failed silently
    }
  };

  const handlePlayAgain = () => {
    navigation.replace('Game');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.title}>GAME OVER</Text>

        <View style={styles.scoreSection}>
          <Text style={styles.streakLabel}>You got</Text>
          <Text style={styles.streakValue}>{finalStreak}</Text>
          <Text style={styles.streakLabel}>in a row!</Text>
        </View>

        {isNewHighScore && (
          <View style={styles.newHighScoreBadge}>
            <Text style={styles.newHighScoreText}>New High Score!</Text>
          </View>
        )}

        <View style={styles.bestSection}>
          <Text style={styles.bestLabel}>Best</Text>
          <Text style={styles.bestValue}>{highScore}</Text>
        </View>

        <TouchableOpacity
          style={styles.shareButton}
          onPress={handleShare}
          activeOpacity={0.8}>
          <Text style={styles.shareButtonText}>SHARE</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.playAgainButton}
          onPress={handlePlayAgain}
          activeOpacity={0.8}>
          <Text style={styles.playAgainButtonText}>PLAY AGAIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#8B949E',
    letterSpacing: 4,
  },
  scoreSection: {
    alignItems: 'center',
    marginTop: 32,
  },
  streakLabel: {
    fontSize: 18,
    color: '#8B949E',
    fontWeight: '500',
  },
  streakValue: {
    fontSize: 96,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 104,
  },
  newHighScoreBadge: {
    backgroundColor: '#238636',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 16,
  },
  newHighScoreText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  bestSection: {
    alignItems: 'center',
    marginTop: 24,
    flexDirection: 'row',
    gap: 8,
  },
  bestLabel: {
    fontSize: 18,
    color: '#8B949E',
    fontWeight: '500',
  },
  bestValue: {
    fontSize: 18,
    color: '#58A6FF',
    fontWeight: '800',
  },
  shareButton: {
    marginTop: 48,
    backgroundColor: '#238636',
    paddingVertical: 16,
    paddingHorizontal: 64,
    borderRadius: 14,
  },
  shareButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  playAgainButton: {
    marginTop: 16,
    backgroundColor: '#21262D',
    borderWidth: 1,
    borderColor: '#30363D',
    paddingVertical: 16,
    paddingHorizontal: 64,
    borderRadius: 14,
  },
  playAgainButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
});

export default GameOverScreen;
