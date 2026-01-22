# TODO: Implement 4 Rounds Setup

## Tasks
- [x] Add round selector to Setup.tsx (dropdown for Round 1-4)
- [x] Update handleContinue in Setup.tsx to save selectedRound to localStorage
- [ ] Verify that firebaseService supports round1 to round4 data
- [ ] Test the round selection in the game flow

## Information Gathered
- Setup.tsx: Updated with round selector and localStorage save.
- App.tsx: Game board that uses 'selectedRound' from localStorage (defaults to 'round1').
- answer.tsx: Loads round data based on 'selectedRound' for questions and answers.
- Firebase service likely has round data for multiple rounds.

## Plan
- Round selector added to Setup.tsx.
- Selected round stored as 'round1', 'round2', etc. in localStorage.
- Game uses the selected round for loading questions and answers.

## Dependent Files
- src/Setup.tsx: Round selector added and handleContinue updated.

## Followup Steps
- Test the setup with different rounds.
- Confirm firebase has data for all 4 rounds.
