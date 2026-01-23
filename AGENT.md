# Agent Guide - Morning Tasks App

## Project Overview

This is a Hebrew-language morning routine tracking app for children. It's a single-page web application that helps kids complete their morning tasks with interactive feedback, sound effects, and celebrations. The app supports multiple children (Uri, Agam, and Ilan) with separate task lists for each.

## Architecture

### Technology Stack
- **Backend**: Node.js HTTP server (no frameworks)
- **Frontend**: Vanilla HTML/CSS/JavaScript (no frameworks)
- **Storage**: Browser localStorage for persistent state
- **Audio**: Web Audio API for sound effects

### File Structure
```
/Users/adar/personal/rooster/
├── server.js          # Main application file (all-in-one)
├── README.md          # User-facing documentation
├── AGENT.md           # This file - agent reference guide
├── .gitignore         # Git ignore rules
└── rooster/           # Python virtual environment (not part of the app)
```

## Key Information

### Single File Architecture
The entire application is contained in [server.js](server.js). It's a Node.js HTTP server that serves a complete HTML page with embedded CSS and JavaScript. There are no external dependencies.

### Port and Network Access
- Default port: **3000**
- Server binds to `0.0.0.0` to allow network access
- Displays local IP on startup for WiFi device access

## Code Structure in server.js

### Key Line Ranges
1. **Lines 1-5**: Server setup and configuration
2. **Lines 6-770**: HTTP request handler (serves HTML)
3. **Lines 15-298**: CSS styles
4. **Lines 301-327**: Kid selection page HTML
5. **Lines 329-396**: Tasks page HTML
6. **Lines 345-392**: Task list items (8 tasks)
7. **Lines 398-766**: JavaScript logic
8. **Lines 772-792**: Network utilities and server startup

### JavaScript Functions

#### Kid Management
- `selectKid(kidName)` (line 411): Handles kid selection, loads their state
- `returnToSelection()` (line 446): Returns to kid selection screen
- `currentKid` (line 406): Global variable tracking currently selected kid

#### State Management
- `loadState()` (line 488): Loads task completion state from localStorage
- `saveState(taskId, isCompleted)` (line 506): Saves state to localStorage
- localStorage keys format: `{kidName}-task-{taskId}` (e.g., "uri-task-1")

#### Task Tracking
- `updateProgress()` (line 532): Updates progress bar and checks for completion
- `resetTasks()` (line 559): Resets all tasks to incomplete state
- Task click handler (lines 512-529): Toggles task completion

#### Inactivity Timer
- `INACTIVITY_TIMEOUT` (line 408): Currently 16000ms (16 seconds)
- `resetInactivityTimer()` (line 466): Resets the inactivity timer
- `clearInactivityTimer()` (line 473): Clears the timer
- Returns to selection screen after inactivity period

#### Sound Effects
- `sounds` object (lines 570-682): Different sound for each of 8 tasks
- `playSound(taskId)` (line 684): Plays sound for specific task
- `playApplause()` (line 695): Celebration sound when all tasks complete
- Uses Web Audio API with oscillators

#### Celebrations
- `createConfetti()` (line 744): Creates animated confetti on completion
- `celebration` element (lines 166-180, 340-342): Shows completion message

## Task List

The app tracks 8 morning tasks (lines 345-391):

1. קמתי בבוקר (Woke up) - 😊
2. סידרתי את המיטה (Made the bed) - 🛏️
3. אכלתי/שתיתי (Ate/Drank) - 🍴
4. צחצחתי שיניים (Brushed teeth) - 😬
5. התלבשתי (Got dressed) - 👕
6. הלכתי לשירותים (Used bathroom) - 🚽
7. סידרתי את התיק (Packed bag) - 🎒
8. מילאתי בקבוק מים (Filled water bottle) - 💧

Each task has:
- `data-task` attribute (1-8) used for state management
- Icon (emoji or inline SVG)
- Hebrew text description
- Associated sound effect

## Three Kids

The app supports three children (lines 308-326):

1. **Uri (אורי)**: 👽 Alien emoji
2. **Agam (אגם)**: 🐘 Elephant emoji
3. **Ilan (אילן)**: 🐬 Dolphin emoji

Each kid has:
- Separate localStorage state
- Personalized title when selected
- Independent task tracking

## State Management Details

### localStorage Schema
- Key format: `{kidName}-task-{taskNumber}`
- Value: `"true"` or `"false"` (strings)
- Example keys:
  - `uri-task-1` through `uri-task-8`
  - `agam-task-1` through `agam-task-8`
  - `ilan-task-1` through `ilan-task-8`

### State Persistence
- State loads when kid is selected (line 439)
- State saves on task toggle (lines 520, 524)
- State resets via "התחל מחדש" button (line 559)

## Common Modifications

### Adding/Removing Tasks
1. Modify HTML task items (lines 345-391)
2. Update total task count calculation (line 534)
3. Add sound effect in `sounds` object (lines 570-682)
4. Update line numbers in README.md

### Changing Kids
1. Modify kid buttons HTML (lines 308-326)
2. Update `selectKid()` function logic (lines 411-443)
3. Add/remove kid name conditions for title

### Adjusting Inactivity Timeout
- Change `INACTIVITY_TIMEOUT` constant (line 408)
- Value is in milliseconds (current: 16000 = 16 seconds)

### Modifying Styles
- All CSS is inline (lines 15-298)
- Colors: Lines 25, 46, 53, 68, 131, 143, etc.
- Fonts: Line 23
- Layout: Various sections throughout CSS

### Changing Port
- Modify `PORT` constant (line 4)
- Default: 3000

## Running the App

```bash
# Start server
node server.js

# Access locally
http://localhost:3000

# Access from network devices
http://{LOCAL_IP}:3000
```

## Important Notes for Agents

1. **Single File**: Everything is in server.js - HTML, CSS, and JavaScript are all embedded
2. **No Build Step**: Direct execution with Node.js, no compilation needed
3. **No Dependencies**: Uses only Node.js built-in modules (http, os)
4. **localStorage Only**: All state is client-side in browser localStorage
5. **Hebrew Text**: Interface is RTL (right-to-left) with Hebrew text
6. **Stateless Server**: Server just serves HTML, no server-side state
7. **Multiple Clients**: Each browser/device maintains its own state independently

## Recent Changes

- Updated to support multiple kids (Uri, Agam, Ilan) with separate task lists
- Added kid selection page with flip animations
- Implemented per-kid localStorage keys
- Added inactivity timer to return to selection screen
- Tasks now use individual localStorage keys per kid

## Testing Checklist

When making changes, verify:
- [ ] Server starts without errors
- [ ] Page loads in browser
- [ ] Kid selection works and shows correct name in title
- [ ] Tasks can be toggled (check/uncheck)
- [ ] Progress bar updates correctly
- [ ] Sound effects play on task completion
- [ ] Celebration triggers at 100% completion
- [ ] State persists after page reload for each kid
- [ ] Reset button clears all tasks
- [ ] Back button returns to kid selection
- [ ] Inactivity timer returns to selection
- [ ] Accessible from other devices on network
