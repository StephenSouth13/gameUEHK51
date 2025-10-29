# ESCAPE THE SCAM 2.0 - End-to-End Testing Checklist

## Complete Game Flow Test

### Phase 1: Login Screen
- [ ] Player enters name and student ID
- [ ] Form validation works (no empty fields)
- [ ] "START GAME" button transitions to Intro Screen
- [ ] Neon glow effects display correctly

### Phase 2: Intro Screen
- [ ] Story/rules display correctly
- [ ] Cyberpunk aesthetic with neon effects visible
- [ ] "BEGIN" button transitions to Level 1 (GameViewport)
- [ ] Game timer starts at 600 seconds

### Phase 3: Level 1 Gameplay
- [ ] Player spawns at position (100, 300)
- [ ] Arrow keys and WASD controls work for movement
- [ ] Player sprite animates at 10 FPS with direction flipping
- [ ] Obstacles display with correct neon colors:
  - Scammer (Pink/Magenta)
  - Malware (Cyan)
  - Phishing (Green)
- [ ] Obstacle sprites animate at 8 FPS
- [ ] Mini-map shows player position and obstacles
- [ ] HUD displays: Lives (3), Level (1), Score (0), Time (10:00)

### Phase 4: Quiz System
- [ ] Collision with obstacle triggers quiz overlay
- [ ] Quiz displays question and 4 options
- [ ] 15-second timer counts down
- [ ] Correct answer:
  - [ ] Sound effect plays (correct.mp3)
  - [ ] Message shows "CORRECT! +10 Points"
  - [ ] Score increases by 10
  - [ ] Obstacle disappears
  - [ ] Level questions counter increments (1/4, 2/4, etc.)
- [ ] Wrong answer:
  - [ ] Sound effect plays (wrong.mp3)
  - [ ] Message shows "WRONG! -120 Seconds"
  - [ ] Timer deducts 120 seconds (NOT lives)
  - [ ] Obstacle remains
  - [ ] No life deducted (only time penalty)
- [ ] Time expires without answer:
  - [ ] Auto-submits as wrong
  - [ ] 120-second penalty applied

### Phase 5: Level Lock & Progression
- [ ] Exit portal shows "Answer all 4 questions (X/4) to escape!"
- [ ] Cannot exit until all 4 questions answered
- [ ] After answering 4 questions:
  - [ ] Exit portal shows "Ready to escape!"
  - [ ] Player can move to exit area (x > 4900)
  - [ ] Level transitions to Level 2
  - [ ] Player resets to starting position
  - [ ] New obstacles spawn
  - [ ] Level counter increments to 2
  - [ ] Questions answered counter resets to 0/4

### Phase 6: Levels 2-3 Progression
- [ ] Repeat Phase 5 for Levels 2 and 3
- [ ] Each level properly increments
- [ ] Level lock system works consistently

### Phase 7: Victory Screen
- [ ] After Level 3 completion, Victory Screen displays
- [ ] Victory sound plays (victory.mp3)
- [ ] Shows:
  - [ ] "ESCAPED!" title with glow animation
  - [ ] "You successfully saved Linh from the scam!" message
  - [ ] Player name (from login)
  - [ ] Student ID (from login)
  - [ ] Final score
  - [ ] Time remaining (should be > 0 if successful)
- [ ] "PLAY AGAIN" button resets game to login screen

### Phase 8: Game Over Condition
- [ ] If lives reach 0, Game Over Screen displays
- [ ] Shows final stats
- [ ] "RESTART" button returns to login

## Critical System Verification

### Penalty Logic
- [ ] Wrong quiz answers: ONLY apply APPLY_PENALTY (120s time)
- [ ] Wrong quiz answers: DO NOT deduct lives
- [ ] Lives only deducted via HURT action (if implemented for collisions)
- [ ] Timer never goes below 0

### Sprite Animation
- [ ] Player uses frame-based animation (10 FPS)
- [ ] Player flips direction with transform: scaleX(-1)
- [ ] Obstacles use frame-based animation (8 FPS)
- [ ] No CSS animations used for sprites

### Level Lock System
- [ ] levelQuestionsAnswered tracks per level
- [ ] Exit portal checks >= 4 answered questions
- [ ] Level progression only occurs when condition met
- [ ] No errors on level transition

### Sound System
- [ ] Background music plays on game start
- [ ] Correct answer sound plays on correct quiz answer
- [ ] Wrong answer sound plays on wrong quiz answer
- [ ] Victory sound plays on victory screen
- [ ] All sounds respect volume settings
- [ ] Autoplay restrictions handled gracefully

### Visual Polish
- [ ] All neon glow effects display correctly
- [ ] Grid background visible
- [ ] Scanlines effect visible
- [ ] Color scheme consistent (Green, Cyan, Pink, Black)
- [ ] No visual glitches or overlapping elements
- [ ] Mini-map displays correctly

## Performance Checks
- [ ] Game runs smoothly at 60 FPS
- [ ] No lag during sprite animation
- [ ] No memory leaks on level transitions
- [ ] Smooth camera follow (scroll smoothing)

## Browser Compatibility
- [ ] Works in Chrome/Chromium
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Responsive on different screen sizes

## Notes
- Total game time: ~10 minutes (600 seconds)
- 3 levels with 4 questions each = 12 total questions
- Each wrong answer costs 120 seconds
- Victory requires completing all 3 levels with time remaining
