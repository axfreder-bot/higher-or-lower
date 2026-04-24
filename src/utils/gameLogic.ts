import { City } from '../data/cities';

/**
 * Get a random pair of two unique cities from the array
 */
export function getRandomPair(cities: City[]): { cityA: City; cityB: City } {
  const shuffled = [...cities].sort(() => Math.random() - 0.5);
  return {
    cityA: shuffled[0],
    cityB: shuffled[1],
  };
}

/**
 * Check if the selected city is the higher-population one
 * @returns true if the answer is correct
 */
export function checkAnswer(
  cityA: City,
  cityB: City,
  selected: 'A' | 'B',
): boolean {
  if (selected === 'A') {
    return cityA.population >= cityB.population;
  }
  return cityB.population >= cityA.population;
}

/**
 * Determine which city in a pair is higher
 */
export function getHigherCity(cityA: City, cityB: City): 'A' | 'B' {
  return cityA.population >= cityB.population ? 'A' : 'B';
}
