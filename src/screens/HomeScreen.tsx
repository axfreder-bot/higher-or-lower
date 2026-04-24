import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {getHighScore} from '../utils/storage';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({navigation}) => {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setHighScore(getHighScore());
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.title}>HIGHER</Text>
        <Text style={styles.title}>OR LOWER?</Text>
        <Text style={styles.subtitle}>US Cities Edition</Text>

        <View style={styles.highScoreContainer}>
          <Text style={styles.highScoreLabel}>Best Streak</Text>
          <Text style={styles.highScoreValue}>{highScore}</Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          onPress={() => navigation.navigate('Game')}
          activeOpacity={0.8}>
          <Text style={styles.playButtonText}>PLAY</Text>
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
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#8B949E',
    marginTop: 8,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  highScoreContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  highScoreLabel: {
    fontSize: 14,
    color: '#8B949E',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  highScoreValue: {
    fontSize: 64,
    fontWeight: '900',
    color: '#58A6FF',
    marginTop: 4,
  },
  playButton: {
    marginTop: 48,
    backgroundColor: '#238636',
    paddingVertical: 18,
    paddingHorizontal: 80,
    borderRadius: 14,
  },
  playButtonText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 3,
  },
});

export default HomeScreen;
