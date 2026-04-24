# Higher or Lower? — Game Design Doc (MVP)
**Owner:** JIP | **Phase:** Week 1 — Concept Validation
**Stack:** React Native 0.74.6 | Local-only (no Firebase in Week 1)

---

## One-Line Pitch
> Compare two US city populations — guess which is bigger. One tap. Endless. How far can you go?

---

## Core Mechanic
- Screen shows **two city cards** side by side
- Each card displays: **city name + state hint**
- Player **taps the card** they believe has the **higher population**
- **Correct** → streak +1, new pair slides in
- **Wrong** → game over

That's it. No timers. No complex rules. One tap.

---

## Win / Lose States

| State | Trigger | Screen |
|-------|---------|--------|
| **Playing** | Still guessing correctly | GameScreen |
| **Game Over** | Wrong tap | GameOverScreen |

No explicit "win" — the game is endless. High score is the measure of mastery.

---

## Score System

- **Streak:** Consecutive correct guesses (resets to 0 on wrong answer)
- **High Score:** All-time best streak, stored locally via MMKV
- **No points, no levels** — streak is the only number

---

## Screens

### 1. HomeScreen
- Title: `HIGHER OR LOWER?` — large, bold, centered
- Subtitle: `US Cities Edition`
- High score display: `Best: 12`
- Large `PLAY` button → navigates to GameScreen

### 2. GameScreen
- Header: `Which is HIGHER?` + current streak counter
- Two city cards side by side:
  - Card A: `[City Name], [State]`
  - Card B: `[City Name], [State]`
- Each card is tappable; on tap: highlight green (correct) or red (wrong) for 600ms, then advance or game over
- Population numbers are **never shown** — that's the game

### 3. GameOverScreen
- Shows: `You got X in a row!`
- If new high score: `New High Score!`
- `SHARE` button → iOS share sheet with: `I got ${streak} in a row! Think you're smarter? higherorlower.app`
- `PLAY AGAIN` button → restarts GameScreen

---

## Data Model

```typescript
interface City {
  id: number;
  name: string;        // "Seattle"
  state: string;       // "Washington"
  population: number;  // 749256
}
```

---

## Navigation Structure

```
StackNavigator
  └── HomeScreen     (initial)
  └── GameScreen
  └── GameOverScreen
```

---

## Technical Stack

| Package | Purpose |
|---------|---------|
| react-native 0.74.6 | Framework |
| @react-navigation/native + native-stack | Navigation |
| react-native-screens + safe-area-context | Screen optimization |
| react-native-mmkv | Local high score storage |
| react-native-share | iOS share sheet |
| react-native-haptic-feedback | Tap confirmation haptics |

---

## What's NOT in Week 1 MVP

- Daily Challenges, Multiple categories, Leaderboard, Firebase, Sound effects

---

## Decision Gates for Week 1

- [x] 200 US city population data sourced (2020 Census)
- [x] Game loop is 1-tap, no ambiguity
- [x] Share moment defined (text share sheet)
- [x] iOS build succeeds on simulator
