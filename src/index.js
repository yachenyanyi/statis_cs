const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>精准点击测试</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        body {
            background-color: #f5f7fa;
            color: #2c3e50;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;
        }
        .container {
            width: 100%;
            max-width: 1000px;
            margin: 20px auto;
        }
        header {
            text-align: center;
            margin: 20px 0;
        }
        h1 {
            font-size: 2.5rem;
            color: #3498db;
            margin-bottom: 10px;
        }
        .subtitle {
            color: #7f8c8d;
            font-size: 1.1rem;
        }
        .setup-panel {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
            padding: 30px;
            margin: 30px 0;
            transition: all 0.3s ease;
        }
        .setup-title {
            font-size: 1.8rem;
            color: #2c3e50;
            margin-bottom: 25px;
            text-align: center;
        }
        .settings-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin-bottom: 30px;
        }
        .setting-item {
            display: flex;
            flex-direction: column;
        }
        .setting-label {
            font-size: 1.1rem;
            margin-bottom: 10px;
            font-weight: 500;
            color: #2c3e50;
        }
        .setting-input {
            padding: 12px 15px;
            border: 2px solid #e0e6ed;
            border-radius: 12px;
            font-size: 1.1rem;
            transition: border-color 0.3s;
            width: 100%;
        }
        .setting-input:focus {
            outline: none;
            border-color: #3498db;
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
        }
        .preview-container {
            background: #f8f9fa;
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            margin: 25px 0;
            border: 2px dashed #dce4ec;
        }
        .preview-title {
            font-size: 1.3rem;
            margin-bottom: 15px;
            color: #2c3e50;
        }
        .preview-area {
            width: 100%;
            height: 250px;
            background: white;
            border-radius: 12px;
            position: relative;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .preview-ball {
            position: absolute;
            border-radius: 50%;
            background: linear-gradient(135deg, #3498db, #2980b9);
            box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
        }
        .start-btn {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            border: none;
            padding: 16px 45px;
            font-size: 1.3rem;
            border-radius: 14px;
            cursor: pointer;
            margin: 20px auto;
            display: block;
            box-shadow: 0 6px 15px rgba(52, 152, 219, 0.4);
            transition: all 0.3s ease;
            font-weight: 600;
        }
        .start-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(52, 152, 219, 0.5);
        }
        .start-btn:active {
            transform: translateY(0);
        }
        #game-area {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: white;
            display: none;
            flex-direction: column;
            z-index: 1000;
        }
        .game-header {
            padding: 15px 30px;
            background: #f8f9fa;
            border-bottom: 2px solid #e9ecef;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .timer {
            font-size: 1.8rem;
            font-weight: bold;
            color: #e74c3c;
            background: white;
            padding: 8px 20px;
            border-radius: 12px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
        }
        .ball {
            position: absolute;
            border-radius: 50%;
            background: linear-gradient(135deg, #3498db, #2980b9);
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(52, 152, 219, 0.4);
        }
        .results-panel {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            padding: 40px;
            max-width: 600px;
            margin: 40px auto;
            text-align: center;
            animation: fadeIn 0.5s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .results-title {
            font-size: 2.2rem;
            color: #2c3e50;
            margin-bottom: 25px;
        }
        .result-stats {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
            margin: 30px 0;
        }
        .stat-box {
            background: #f8f9fa;
            border-radius: 14px;
            padding: 25px 15px;
            border: 2px solid #e9ecef;
        }
        .stat-value {
            font-size: 3.5rem;
            font-weight: bold;
            color: #3498db;
            margin: 10px 0;
        }
        .stat-label {
            font-size: 1.2rem;
            color: #7f8c8d;
        }
        .accuracy-circle {
            width: 180px;
            height: 180px;
            border-radius: 50%;
            background: conic-gradient(#3498db 0%, #3498db var(--accuracy), #e9ecef var(--accuracy), #e9ecef 100%);
            margin: 0 auto 20px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
        }
        .accuracy-text {
            position: absolute;
            font-size: 2.5rem;
            font-weight: bold;
            color: #2c3e50;
        }
        .accuracy-label {
            margin-top: 15px;
            font-size: 1.4rem;
            font-weight: 600;
            color: #2c3e50;
        }
        .restart-btn {
            background: linear-gradient(135deg, #2ecc71, #27ae60);
            color: white;
            border: none;
            padding: 14px 40px;
            font-size: 1.2rem;
            border-radius: 12px;
            cursor: pointer;
            margin-top: 20px;
            box-shadow: 0 6px 15px rgba(46, 204, 113, 0.4);
            transition: all 0.3s ease;
            font-weight: 600;
        }
        .restart-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(46, 204, 113, 0.5);
        }
        .instructions {
            background: #e3f2fd;
            border-radius: 12px;
            padding: 20px;
            margin: 25px 0;
            color: #2980b9;
            line-height: 1.6;
            font-size: 1.05rem;
        }
        @media (max-width: 768px) {
            .settings-grid {
                grid-template-columns: 1fr;
            }
            .result-stats {
                grid-template-columns: 1fr;
            }
            .stat-value {
                font-size: 2.8rem;
            }
            .accuracy-circle {
                width: 150px;
                height: 150px;
            }
            .accuracy-text {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>精准点击测试</h1>
            <p class="subtitle">测试你的定位速度与点击精准度</p>
        </header>
        <div class="setup-panel">
            <h2 class="setup-title">游戏设置</h2>
            <div class="settings-grid">
                <div class="setting-item">
                    <label class="setting-label">屏幕小球数量</label>
                    <input type="number" id="ball-count" class="setting-input" min="1" max="20" value="5">
                </div>
                <div class="setting-item">
                    <label class="setting-label">小球直径 (px)</label>
                    <input type="number" id="ball-size" class="setting-input" min="20" max="100" value="50">
                </div>
            </div>
            <div class="preview-container">
                <div class="preview-title">小球预览</div>
                <div class="preview-area" id="preview-area"></div>
            </div>
            <div class="instructions">
                <strong>游戏规则：</strong> 点击所有出现的蓝色小球。小球被点击后会立即消失并在新位置生成。游戏持续60秒，结束后将显示您的点击精准度和成功数量。
            </div>
            <button id="start-btn" class="start-btn">开始测试</button>
        </div>
        <div class="results-panel" id="results-panel" style="display: none;">
            <h2 class="results-title">测试结果</h2>
            <div class="accuracy-circle" style="--accuracy: 75%">
                <span class="accuracy-text" id="accuracy-text">75%</span>
            </div>
            <div class="accuracy-label">点击精准度</div>
            <div class="result-stats">
                <div class="stat-box">
                    <div class="stat-label">成功点击</div>
                    <div class="stat-value" id="hits-count">0</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label">总点击数</div>
                    <div class="stat-value" id="total-clicks">0</div>
                </div>
            </div>
            <button id="restart-btn" class="restart-btn">重新测试</button>
        </div>
    </div>
    <div id="game-area">
        <div class="game-header">
            <div class="timer" id="timer">60</div>
        </div>
    </div>
    <script>
        // DOM Elements
        const setupPanel = document.querySelector('.setup-panel');
        const resultsPanel = document.getElementById('results-panel');
        const gameArea = document.getElementById('game-area');
        const previewArea = document.getElementById('preview-area');
        const ballCountInput = document.getElementById('ball-count');
        const ballSizeInput = document.getElementById('ball-size');
        const startBtn = document.getElementById('start-btn');
        const restartBtn = document.getElementById('restart-btn');
        const timerElement = document.getElementById('timer');
        const hitsCountElement = document.getElementById('hits-count');
        const totalClicksElement = document.getElementById('total-clicks');
        const accuracyTextElement = document.getElementById('accuracy-text');
        const accuracyCircle = document.querySelector('.accuracy-circle');

        // Game variables
        let ballCount = 5;
        let ballSize = 50;
        let gameActive = false;
        let gameTime = 60;
        let timer;
        let balls = [];
        let totalClicks = 0;
        let successfulClicks = 0;

        // Initialize preview
        function updatePreview() {
            previewArea.innerHTML = '';
            ballCount = parseInt(ballCountInput.value) || 5;
            ballSize = parseInt(ballSizeInput.value) || 50;
            ballCount = Math.max(1, Math.min(20, ballCount));
            ballSize = Math.max(20, Math.min(100, ballSize));
            ballCountInput.value = ballCount;
            ballSizeInput.value = ballSize;

            for (let i = 0; i < Math.min(ballCount, 10); i++) {
                const ball = document.createElement('div');
                ball.className = 'preview-ball';
                ball.style.width = \`\${ballSize}px\`;
                ball.style.height = \`\${ballSize}px\`;
                const rows = Math.ceil(Math.sqrt(Math.min(ballCount, 10)));
                const cols = Math.ceil(Math.min(ballCount, 10) / rows);
                const row = Math.floor(i / cols);
                const col = i % cols;
                const posX = (col / cols) * (previewArea.offsetWidth - ballSize) + (previewArea.offsetWidth - ballSize * cols) / (cols + 1);
                const posY = (row / rows) * (previewArea.offsetHeight - ballSize) + 70;
                ball.style.left = \`\${posX}px\`;
                ball.style.top = \`\${posY}px\`;
                previewArea.appendChild(ball);
            }
        }

        // Create a ball at a random position
        function createBall() {
            const ball = document.createElement('div');
            ball.className = 'ball';
            ball.style.width = \`\${ballSize}px\`;
            ball.style.height = \`\${ballSize}px\`;

            const maxX = gameArea.offsetWidth - ballSize;
            const maxY = gameArea.offsetHeight - ballSize - 60;
            const randomX = Math.floor(Math.random() * maxX);
            const randomY = Math.floor(Math.random() * maxY) + 60;
            ball.style.left = \`\${randomX}px\`;
            ball.style.top = \`\${randomY}px\`;

            ball.addEventListener('click', (e) => {
                if (gameActive) {
                    successfulClicks++;
                    gameArea.removeChild(ball);
                    balls = balls.filter(b => b !== ball);
                    createBall();
                    // 注意：不调用 e.stopPropagation()，让点击事件冒泡到 gameArea
                }
            });

            gameArea.appendChild(ball);
            balls.push(ball);
            return ball;
        }

        // Start the game
        function startGame() {
            totalClicks = 0;
            successfulClicks = 0;
            gameTime = 60;

            setupPanel.style.display = 'none';
            gameArea.style.display = 'flex';

            balls.forEach(ball => {
                if (ball.parentNode) ball.remove();
            });
            balls = [];

            for (let i = 0; i < ballCount; i++) {
                createBall();
            }

            timerElement.textContent = gameTime;
            gameActive = true;
            clearInterval(timer);
            timer = setInterval(() => {
                gameTime--;
                timerElement.textContent = gameTime;
                if (gameTime <= 0) {
                    endGame();
                }
            }, 1000);

            // ✅ 重要：统一在 gameArea 上监听点击，每次点击都计数
            // 先移除可能已存在的监听器（避免重复绑定）
            gameArea.removeEventListener('click', gameAreaClickHandler);
            gameArea.addEventListener('click', gameAreaClickHandler);
        }

        function gameAreaClickHandler() {
            if (gameActive) {
                totalClicks++;
            }
        }

        // End the game and show results
        function endGame() {
            gameActive = false;
            clearInterval(timer);

            balls.forEach(ball => {
                if (ball.parentNode) ball.remove();
            });
            balls = [];

            gameArea.style.display = 'none';
            setupPanel.style.display = 'none';
            resultsPanel.style.display = 'block';

            const accuracy = totalClicks > 0 ? Math.round((successfulClicks / totalClicks) * 100) : 0;
            hitsCountElement.textContent = successfulClicks;
            totalClicksElement.textContent = totalClicks;
            accuracyTextElement.textContent = \`\${accuracy}%\`;
            accuracyCircle.style.setProperty('--accuracy', \`\${accuracy}%\`);

            resultsPanel.scrollIntoView({ behavior: 'smooth' });
        }

        // Event Listeners
        ballCountInput.addEventListener('input', updatePreview);
        ballSizeInput.addEventListener('input', updatePreview);
        startBtn.addEventListener('click', startGame);
        restartBtn.addEventListener('click', () => {
            resultsPanel.style.display = 'none';
            setupPanel.style.display = 'block';
            setupPanel.scrollIntoView({ behavior: 'smooth' });
        });

        window.addEventListener('load', updatePreview);
        window.addEventListener('resize', updatePreview);
    </script>
</body>
</html>`;

export default {
	async fetch(request, env, ctx) {
		return new Response(html, {
			headers: {
				'content-type': 'text/html;charset=UTF-8',
			},
		});
	},
};
