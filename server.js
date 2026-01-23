const http = require('http');
const os = require('os');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html dir="rtl" lang="he">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>🌅 משימות הבוקר של הילדים</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Arial', sans-serif;
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
            padding: 10px;
            direction: rtl;
          }

          .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            padding: 15px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          }

          .header {
            text-align: center;
            margin-bottom: 12px;
          }

          h1 {
            font-size: 1.6em;
            color: #667eea;
            margin: 5px 0;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
          }

          .subtitle {
            font-size: 0.9em;
            color: #764ba2;
            margin-bottom: 8px;
          }

          .progress-container {
            background: #f0f0f0;
            border-radius: 15px;
            height: 20px;
            margin: 10px 0;
            overflow: hidden;
            position: relative;
          }

          .progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
            width: 0%;
            transition: width 0.5s ease;
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 0.85em;
            color: white;
          }

          .tasks-list {
            list-style: none;
            margin: 10px 0;
          }

          .task-item {
            background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
            border: 2px solid #e0e0e0;
            border-radius: 12px;
            padding: 10px;
            margin: 8px 0;
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .task-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          }

          .task-item.completed {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            border-color: #4facfe;
            opacity: 0.8;
          }

          .task-item.fade-out {
            animation: fadeOut 0.5s ease forwards;
          }

          @keyframes fadeOut {
            0% {
              opacity: 1;
              transform: scale(1);
            }
            100% {
              opacity: 0;
              transform: scale(0.8);
              height: 0;
              margin: 0;
              padding: 0;
            }
          }

          .task-checkbox {
            width: 28px;
            height: 28px;
            border: 2px solid #667eea;
            border-radius: 50%;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            background: white;
            transition: all 0.3s ease;
          }

          .task-item.completed .task-checkbox {
            background: #4facfe;
            border-color: #4facfe;
          }

          .task-icon {
            font-size: 2em;
            flex-shrink: 0;
            margin-left: 8px;
          }

          .task-text {
            font-size: 1em;
            color: #333;
            font-weight: 600;
            flex-grow: 1;
          }

          .task-item.completed .task-text {
            text-decoration: line-through;
            color: #666;
          }

          .celebration {
            display: none;
            text-align: center;
            font-size: 2em;
            margin: 10px 0;
            animation: bounce 0.5s ease infinite;
          }

          .celebration.show {
            display: block;
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          .reset-button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 15px;
            font-size: 1em;
            font-weight: bold;
            cursor: pointer;
            width: 100%;
            margin-top: 10px;
            transition: all 0.3s ease;
            box-shadow: 0 3px 5px rgba(0, 0, 0, 0.2);
          }

          .reset-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }

          .back-button {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 15px;
            font-size: 1em;
            font-weight: bold;
            cursor: pointer;
            width: 100%;
            margin-top: 8px;
            transition: all 0.3s ease;
            box-shadow: 0 3px 5px rgba(0, 0, 0, 0.2);
          }

          .back-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }

          @keyframes confetti {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
          }

          .hidden {
            display: none !important;
          }

          .kid-buttons {
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin: 20px 0;
          }

          .kid-button {
            background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
            border: 3px solid #667eea;
            border-radius: 20px;
            padding: 70px 90px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 80px;
          }

          .kid-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
          }

          .kid-image {
            font-size: 5em;
            flex-shrink: 0;
          }

          .kid-name {
            font-size: 2.5em;
            font-weight: bold;
            color: #667eea;
          }

          .flip-out {
            animation: flipOut 0.6s ease forwards;
          }

          .flip-in {
            animation: flipIn 0.6s ease forwards;
          }

          @keyframes flipOut {
            0% {
              transform: rotateY(0deg);
              opacity: 1;
            }
            100% {
              transform: rotateY(90deg);
              opacity: 0;
            }
          }

          @keyframes flipIn {
            0% {
              transform: rotateY(-90deg);
              opacity: 0;
            }
            100% {
              transform: rotateY(0deg);
              opacity: 1;
            }
          }
        </style>
      </head>
      <body>
        <!-- Kid Selection Page -->
        <div class="container" id="selectionPage">
          <div class="header">
            <h1>🌅 משימות הבוקר</h1>
            <div class="subtitle">בחרו את שמכם 🚀</div>
          </div>

          <div class="kid-buttons">
            <button class="kid-button" onclick="selectKid('uri')">
              <div class="kid-image">👽</div>
              <div class="kid-name">אורי</div>
              <div class="kid-image">👽</div>
            </button>

            <button class="kid-button" onclick="selectKid('agam')">
              <div class="kid-image">🐘</div>
              <div class="kid-name">אגם</div>
              <div class="kid-image">🐘</div>
            </button>

            <button class="kid-button" onclick="selectKid('ilan')">
              <div class="kid-image">🐬</div>
              <div class="kid-name">אילן</div>
              <div class="kid-image">🐬</div>
            </button>
          </div>
        </div>

        <!-- Tasks Page -->
        <div class="container hidden" id="tasksPage">
          <div class="header">
            <h1 id="tasksTitle">🌅 משימות הבוקר</h1>
            <div class="subtitle">בוא נתכונן ליום מדהים! 🚀</div>
          </div>

          <div class="progress-container">
            <div class="progress-bar" id="progressBar">0%</div>
          </div>

          <div class="celebration" id="celebration">
            🎉 כל הכבוד! סיימת הכל! 🌟
          </div>

          <ul class="tasks-list" id="tasksList">
            <li class="task-item" data-task="1">
              <div class="task-checkbox"></div>
              <div class="task-icon">😊</div>
              <div class="task-text">קמתי בבוקר</div>
            </li>

            <li class="task-item" data-task="2">
              <div class="task-checkbox"></div>
              <div class="task-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' width='48' height='48'%3E%3Crect x='8' y='28' width='48' height='24' rx='2' fill='%238B4513'/%3E%3Crect x='6' y='24' width='52' height='6' rx='1' fill='%23A0522D'/%3E%3Crect x='10' y='30' width='44' height='18' fill='%23E8F4F8'/%3E%3Cpath d='M 10 34 Q 32 38 54 34' stroke='%23B0D4E8' stroke-width='1' fill='none'/%3E%3Cpath d='M 10 40 Q 32 44 54 40' stroke='%23B0D4E8' stroke-width='1' fill='none'/%3E%3Crect x='4' y='50' width='4' height='8' rx='1' fill='%238B4513'/%3E%3Crect x='56' y='50' width='4' height='8' rx='1' fill='%238B4513'/%3E%3C/svg%3E" alt="bed" style="width: 1em; height: 1em; vertical-align: middle;"/></div>
              <div class="task-text">סידרתי את המיטה</div>
            </li>

            <li class="task-item" data-task="3">
              <div class="task-checkbox"></div>
              <div class="task-icon">🍴</div>
              <div class="task-text">אכלתי/שתיתי</div>
            </li>

            <li class="task-item" data-task="4">
              <div class="task-checkbox"></div>
              <div class="task-icon">😬</div>
              <div class="task-text">צחצחתי שיניים</div>
            </li>

            <li class="task-item" data-task="5">
              <div class="task-checkbox"></div>
              <div class="task-icon">👕</div>
              <div class="task-text">התלבשתי</div>
            </li>

            <li class="task-item" data-task="6">
              <div class="task-checkbox"></div>
              <div class="task-icon">🚽</div>
              <div class="task-text">הלכתי לשירותים</div>
            </li>

            <li class="task-item" data-task="7">
              <div class="task-checkbox"></div>
              <div class="task-icon">🎒</div>
              <div class="task-text">סידרתי את התיק</div>
            </li>

            <li class="task-item" data-task="8">
              <div class="task-checkbox"></div>
              <div class="task-icon">💧</div>
              <div class="task-text">מילאתי בקבוק מים</div>
            </li>
          </ul>

          <button class="reset-button" onclick="resetTasks()">🔄 התחל מחדש</button>
          <button class="back-button" onclick="returnToSelection()">🏠 חזרה לתפריט הראשי</button>
        </div>

        <script>
          const tasks = document.querySelectorAll('.task-item');
          const progressBar = document.getElementById('progressBar');
          const celebration = document.getElementById('celebration');
          const selectionPage = document.getElementById('selectionPage');
          const tasksPage = document.getElementById('tasksPage');
          const tasksTitle = document.getElementById('tasksTitle');

          let currentKid = null;
          let inactivityTimer = null;
          const INACTIVITY_TIMEOUT = 16000; // 3 seconds

          // Check and perform midnight reset if needed
          function checkMidnightReset() {
            const today = new Date().toDateString();
            const lastResetDate = localStorage.getItem('lastResetDate');

            if (lastResetDate !== today) {
              // It's a new day, reset all tasks for all kids
              const kids = ['uri', 'agam', 'ilan'];
              kids.forEach(kid => {
                for (let i = 1; i <= 8; i++) {
                  localStorage.removeItem(kid + '-task-' + i);
                }
              });

              // Update the last reset date
              localStorage.setItem('lastResetDate', today);
            }
          }

          // Kid selection
          function selectKid(kidName) {
            // Check for midnight reset before loading kid's tasks
            checkMidnightReset();
            currentKid = kidName;

            // Update title
            if (kidName === 'uri') {
              tasksTitle.textContent = '🌅 משימות הבוקר של אורי';
            } else if (kidName === 'agam') {
              tasksTitle.textContent = '🌅 משימות הבוקר של אגם';
            } else if (kidName === 'ilan') {
              tasksTitle.textContent = '🌅 משימות הבוקר של אילן';
            }

            // Flip animation
            selectionPage.classList.add('flip-out');

            setTimeout(() => {
              selectionPage.classList.add('hidden');
              selectionPage.classList.remove('flip-out');

              tasksPage.classList.remove('hidden');
              tasksPage.classList.add('flip-in');

              setTimeout(() => {
                tasksPage.classList.remove('flip-in');
              }, 600);
            }, 600);

            // Load state for selected kid
            loadState();

            // Start inactivity timer
            resetInactivityTimer();
          }

          // Return to selection page
          function returnToSelection() {
            tasksPage.classList.add('flip-out');

            setTimeout(() => {
              tasksPage.classList.add('hidden');
              tasksPage.classList.remove('flip-out');

              selectionPage.classList.remove('hidden');
              selectionPage.classList.add('flip-in');

              setTimeout(() => {
                selectionPage.classList.remove('flip-in');
              }, 600);
            }, 600);

            currentKid = null;
            clearInactivityTimer();
          }

          // Inactivity timer
          function resetInactivityTimer() {
            clearInactivityTimer();
            inactivityTimer = setTimeout(() => {
              returnToSelection();
            }, INACTIVITY_TIMEOUT);
          }

          function clearInactivityTimer() {
            if (inactivityTimer) {
              clearTimeout(inactivityTimer);
              inactivityTimer = null;
            }
          }

          // Reset timer on any interaction
          document.addEventListener('click', () => {
            if (currentKid) {
              resetInactivityTimer();
            }
          });

          // Load saved state
          function loadState() {
            if (!currentKid) return;

            tasks.forEach(task => {
              const taskId = task.dataset.task;
              const isCompleted = localStorage.getItem(currentKid + '-task-' + taskId) === 'true';
              if (isCompleted) {
                task.classList.add('completed');
                task.querySelector('.task-checkbox').textContent = '✓';
              } else {
                task.classList.remove('completed');
                task.querySelector('.task-checkbox').textContent = '';
              }
            });
            updateProgress();
          }

          // Save state
          function saveState(taskId, isCompleted) {
            if (!currentKid) return;
            localStorage.setItem(currentKid + '-task-' + taskId, isCompleted);
          }

          // Toggle task
          tasks.forEach(task => {
            task.addEventListener('click', () => {
              task.classList.toggle('completed');
              const checkbox = task.querySelector('.task-checkbox');
              const taskId = task.dataset.task;

              if (task.classList.contains('completed')) {
                checkbox.textContent = '✓';
                saveState(taskId, true);
                playSound(taskId);
              } else {
                checkbox.textContent = '';
                saveState(taskId, false);
              }

              updateProgress();
            });
          });

          // Update progress
          function updateProgress() {
            const completed = document.querySelectorAll('.task-item.completed').length;
            const total = tasks.length;
            const percentage = Math.round((completed / total) * 100);

            progressBar.style.width = percentage + '%';
            progressBar.textContent = percentage + '%';

            if (percentage === 100) {
              celebration.classList.add('show');
              createConfetti();
              playApplause();

              // Make all completed tasks fade out after celebration
              setTimeout(() => {
                tasks.forEach(task => {
                  if (task.classList.contains('completed')) {
                    task.classList.add('fade-out');
                  }
                });
              }, 1000);
            } else {
              celebration.classList.remove('show');
            }
          }

          // Reset tasks
          function resetTasks() {
            tasks.forEach(task => {
              task.classList.remove('completed', 'fade-out');
              task.querySelector('.task-checkbox').textContent = '';
              const taskId = task.dataset.task;
              saveState(taskId, false);
            });
            updateProgress();
          }

          // Sound effects - different sound for each task
          const sounds = {
            '1': () => { // קמתי בבוקר - Rooster crow
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = ctx.createOscillator();
              const gainNode = ctx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(ctx.destination);
              oscillator.frequency.setValueAtTime(800, ctx.currentTime);
              oscillator.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.3);
              gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
              oscillator.start(ctx.currentTime);
              oscillator.stop(ctx.currentTime + 0.5);
            },
            '2': () => { // סידרתי את המיטה - Bell ding
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = ctx.createOscillator();
              const gainNode = ctx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(ctx.destination);
              oscillator.frequency.value = 800;
              oscillator.type = 'sine';
              gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
              oscillator.start(ctx.currentTime);
              oscillator.stop(ctx.currentTime + 0.3);
            },
            '3': () => { // אכלתי/שתיתי - Yum sound
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              [400, 500].forEach((freq, i) => {
                const oscillator = ctx.createOscillator();
                const gainNode = ctx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(ctx.destination);
                oscillator.frequency.value = freq;
                gainNode.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.15);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.1);
                oscillator.start(ctx.currentTime + i * 0.15);
                oscillator.stop(ctx.currentTime + i * 0.15 + 0.1);
              });
            },
            '4': () => { // צחצחתי שיניים - Sparkle sound
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              [600, 800, 1000, 1200].forEach((freq, i) => {
                const oscillator = ctx.createOscillator();
                const gainNode = ctx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(ctx.destination);
                oscillator.frequency.value = freq;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.05 + 0.1);
                oscillator.start(ctx.currentTime + i * 0.05);
                oscillator.stop(ctx.currentTime + i * 0.05 + 0.1);
              });
            },
            '5': () => { // התלבשתי - Swoosh
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = ctx.createOscillator();
              const gainNode = ctx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(ctx.destination);
              oscillator.frequency.setValueAtTime(200, ctx.currentTime);
              oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
              oscillator.type = 'sawtooth';
              gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
              oscillator.start(ctx.currentTime);
              oscillator.stop(ctx.currentTime + 0.2);
            },
            '6': () => { // הלכתי לשירותים - Success bell
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              [500, 600, 750].forEach((freq, i) => {
                const oscillator = ctx.createOscillator();
                const gainNode = ctx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(ctx.destination);
                oscillator.frequency.value = freq;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.4, ctx.currentTime + i * 0.12);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.12 + 0.2);
                oscillator.start(ctx.currentTime + i * 0.12);
                oscillator.stop(ctx.currentTime + i * 0.12 + 0.2);
              });
            },
            '7': () => { // סידרתי את התיק - Zip sound
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = ctx.createOscillator();
              const gainNode = ctx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(ctx.destination);
              oscillator.frequency.setValueAtTime(800, ctx.currentTime);
              oscillator.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 0.15);
              oscillator.type = 'square';
              gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
              oscillator.start(ctx.currentTime);
              oscillator.stop(ctx.currentTime + 0.15);
            },
            '8': () => { // מילאתי בקבוק מים - Water drop
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const oscillator = ctx.createOscillator();
              const gainNode = ctx.createGain();
              oscillator.connect(gainNode);
              gainNode.connect(ctx.destination);
              oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
              oscillator.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
              gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
              oscillator.start(ctx.currentTime);
              oscillator.stop(ctx.currentTime + 0.2);
            }
          };

          function playSound(taskId) {
            try {
              if (sounds[taskId]) {
                sounds[taskId]();
              }
            } catch (e) {
              console.log('Sound play failed:', e);
            }
          }

          // Applause sound when all tasks complete
          function playApplause() {
            try {
              const ctx = new (window.AudioContext || window.webkitAudioContext)();

              // Create multiple claps with random timing
              for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                  const oscillator = ctx.createOscillator();
                  const gainNode = ctx.createGain();
                  const filter = ctx.createBiquadFilter();

                  oscillator.connect(filter);
                  filter.connect(gainNode);
                  gainNode.connect(ctx.destination);

                  oscillator.type = 'square';
                  oscillator.frequency.value = 100 + Math.random() * 200;
                  filter.type = 'bandpass';
                  filter.frequency.value = 800;

                  gainNode.gain.setValueAtTime(0.3 + Math.random() * 0.2, ctx.currentTime);
                  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

                  oscillator.start(ctx.currentTime);
                  oscillator.stop(ctx.currentTime + 0.05);
                }, Math.random() * 1500);
              }

              // Victory trumpet at the end
              setTimeout(() => {
                [523, 659, 784, 1047].forEach((freq, i) => {
                  const oscillator = ctx.createOscillator();
                  const gainNode = ctx.createGain();
                  oscillator.connect(gainNode);
                  gainNode.connect(ctx.destination);
                  oscillator.frequency.value = freq;
                  oscillator.type = 'triangle';
                  gainNode.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
                  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.3);
                  oscillator.start(ctx.currentTime + i * 0.15);
                  oscillator.stop(ctx.currentTime + i * 0.15 + 0.3);
                });
              }, 1000);
            } catch (e) {
              console.log('Applause sound failed:', e);
            }
          }

          // Confetti
          function createConfetti() {
            const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];
            for (let i = 0; i < 50; i++) {
              setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animation = 'confetti 3s linear';
                confetti.style.zIndex = '9999';
                document.body.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
              }, i * 30);
            }
          }

          // Don't load state on initial page load (we're on selection page)
          // loadState() will be called when a kid is selected
        </script>
      </body>
    </html>
  `);
});

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

server.listen(PORT, '0.0.0.0', () => {
  const localIP = getLocalIP();
  console.log('\n🚀 Server is running!\n');
  console.log('Access from this computer:');
  console.log(`   http://localhost:${PORT}`);
  console.log('\nAccess from other devices on your WiFi:');
  console.log(`   http://${localIP}:${PORT}`);
  console.log('\n📱 Open this URL on your phone or other computers on the same network!\n');
});
