import {MMKV} from 'react-native-mmkv';

const storage = new MMKV({id: 'higher-or-lower-storage'});

const HIGH_SCORE_KEY = 'highScore';

export const getHighScore = (): number => {
  return storage.getNumber(HIGH_SCORE_KEY) ?? 0;
};

export const setHighScore = (score: number): void => {
  storage.set(HIGH_SCORE_KEY, score);
};

export const updateHighScoreIfNeeded = (score: number): boolean => {
  const current = getHighScore();
  if (score > current) {
    setHighScore(score);
    return true;
  }
  return false;
};
