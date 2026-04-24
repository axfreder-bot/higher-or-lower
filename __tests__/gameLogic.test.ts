import {getRandomPair, checkAnswer, getHigherCity} from '../src/utils/gameLogic';
import {cities} from '../src/data/cities';

describe('gameLogic', () => {
  describe('getRandomPair', () => {
    it('returns two unique cities', () => {
      const {cityA, cityB} = getRandomPair(cities);
      expect(cityA.id).not.toEqual(cityB.id);
    });

    it('returns cities from the provided array', () => {
      const {cityA, cityB} = getRandomPair(cities);
      const cityAExists = cities.some(c => c.id === cityA.id);
      const cityBExists = cities.some(c => c.id === cityB.id);
      expect(cityAExists).toBe(true);
      expect(cityBExists).toBe(true);
    });

    it('both returned cities have required properties', () => {
      const {cityA, cityB} = getRandomPair(cities);
      expect(cityA).toHaveProperty('id');
      expect(cityA).toHaveProperty('name');
      expect(cityA).toHaveProperty('state');
      expect(cityA).toHaveProperty('population');
      expect(cityB).toHaveProperty('id');
      expect(cityB).toHaveProperty('name');
      expect(cityB).toHaveProperty('state');
      expect(cityB).toHaveProperty('population');
    });
  });

  describe('checkAnswer', () => {
    const newYork = cities.find(c => c.name === 'New York')!;
    const losAngeles = cities.find(c => c.name === 'Los Angeles')!;

    it('returns true when selecting the higher population city', () => {
      // New York has higher population than Los Angeles
      const result = checkAnswer(newYork, losAngeles, 'A');
      expect(result).toBe(true);
    });

    it('returns false when selecting the lower population city', () => {
      const result = checkAnswer(newYork, losAngeles, 'B');
      expect(result).toBe(false);
    });

    it('handles equal populations gracefully (A is correct if equal)', () => {
      // If both had same pop, selecting A should return true
      const result = checkAnswer(newYork, newYork, 'A');
      expect(result).toBe(true);
    });
  });

  describe('getHigherCity', () => {
    const newYork = cities.find(c => c.name === 'New York')!;
    const losAngeles = cities.find(c => c.name === 'Los Angeles')!;
    const seattle = cities.find(c => c.name === 'Seattle')!;

    it('returns A when cityA has higher population', () => {
      const result = getHigherCity(newYork, losAngeles);
      expect(result).toBe('A');
    });

    it('returns B when cityB has higher population', () => {
      const result = getHigherCity(losAngeles, newYork);
      expect(result).toBe('B');
    });

    it('returns A when populations are equal', () => {
      const result = getHigherCity(newYork, newYork);
      expect(result).toBe('A');
    });

    it('works for smaller city comparisons', () => {
      // Seattle pop is ~749K, LA is ~3.9M
      const result = getHigherCity(seattle, losAngeles);
      expect(result).toBe('B');
    });
  });
});
