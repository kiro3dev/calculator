const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
fs.mkdirSync(distDir, { recursive: true });

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CI/CD Smart Calculator</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      padding: 16px;
    }
    .calc-card {
      background: #1e293b;
      padding: 24px;
      border-radius: 14px;
      width: 100%;
      max-width: 380px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4);
    }
    h1 {
      font-size: 1.25rem;
      margin: 0 0 16px;
      text-align: center;
    }
    .inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 14px;
    }
    input {
      width: 100%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #334155;
      background: #0f172a;
      color: #fff;
      font-size: 1rem;
    }
    .ops {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 10px;
    }
    .extra-ops {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }
    button {
      padding: 10px;
      border: none;
      border-radius: 8px;
      background: #2563eb;
      color: #fff;
      font-size: 0.95rem;
      cursor: pointer;
    }
    button:hover { background: #1d4ed8; }
    button.secondary { background: #334155; }
    button.secondary:hover { background: #475569; }
    button.danger { background: #dc2626; }
    button.danger:hover { background: #b91c1c; }
    .result-box {
      background: #0f172a;
      padding: 12px;
      border-radius: 8px;
      text-align: center;
      font-size: 1.05rem;
      color: #4ade80;
      margin-bottom: 14px;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      font-size: 0.9rem;
      color: #cbd5e1;
    }
    .history-header button {
      padding: 4px 10px;
      font-size: 0.8rem;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      background: #0f172a;
      border-radius: 8px;
      padding: 10px 12px;
      max-height: 140px;
      overflow-y: auto;
      font-size: 0.88rem;
      color: #e2e8f0;
    }
    li { padding: 4px 0; border-bottom: 1px solid #1e293b; }
    li:last-child { border-bottom: none; }
  </style>
</head>
<body>
  <div class="calc-card">
    <h1>CI/CD Smart Calculator</h1>
    <div class="inputs">
      <input id="numA" type="number" value="16" placeholder="Number A" />
      <input id="numB" type="number" value="4" placeholder="Number B" />
    </div>

    <div class="ops">
      <button onclick="runOp('+')">+</button>
      <button onclick="runOp('-')">-</button>
      <button onclick="runOp('*')">×</button>
      <button onclick="runOp('/')">÷</button>
    </div>

    <div class="extra-ops">
      <button class="secondary" onclick="runOp('^')">A^B</button>
      <button class="secondary" onclick="runOp('sqrt')">√A</button>
      <button class="secondary" onclick="runOp('%')">A% of B</button>
    </div>

    <div class="result-box" id="result">Ready: 16 ÷ 4 = 4</div>

    <div class="history-header">
      <span>Recent History</span>
      <button class="danger" onclick="clearHistory()">Clear</button>
    </div>
    <ul id="historyList">
      <li>16 ÷ 4 = 4</li>
    </ul>
  </div>

  <script>
    const historyItems = ['16 ÷ 4 = 4'];

    function renderHistory() {
      const list = document.getElementById('historyList');
      if (historyItems.length === 0) {
        list.innerHTML = '<li>No history yet</li>';
        return;
      }
      list.innerHTML = historyItems.map((item) => '<li>' + item + '</li>').join('');
    }

    function pushHistory(entry) {
      historyItems.unshift(entry);
      if (historyItems.length > 5) historyItems.pop();
      renderHistory();
    }

    function clearHistory() {
      historyItems.length = 0;
      renderHistory();
    }

    function runOp(op) {
      const a = parseFloat(document.getElementById('numA').value);
      const b = parseFloat(document.getElementById('numB').value);
      const resultEl = document.getElementById('result');

      if (Number.isNaN(a) || (op !== 'sqrt' && Number.isNaN(b))) {
        resultEl.textContent = 'Please enter valid numbers';
        return;
      }

      let value;
      let label;

      if (op === '+') {
        value = a + b;
        label = a + ' + ' + b + ' = ' + value;
      } else if (op === '-') {
        value = a - b;
        label = a + ' - ' + b + ' = ' + value;
      } else if (op === '*') {
        value = a * b;
        label = a + ' × ' + b + ' = ' + value;
      } else if (op === '/') {
        if (b === 0) {
          resultEl.textContent = 'Error: Cannot divide by zero';
          return;
        }
        value = a / b;
        label = a + ' ÷ ' + b + ' = ' + value;
      } else if (op === '^') {
        value = Math.pow(a, b);
        label = a + '^' + b + ' = ' + value;
      } else if (op === 'sqrt') {
        if (a < 0) {
          resultEl.textContent = 'Error: Negative number for √';
          return;
        }
        value = Math.sqrt(a);
        label = '√' + a + ' = ' + value;
      } else if (op === '%') {
        if (b === 0) {
          resultEl.textContent = 'Error: Total cannot be zero';
          return;
        }
        value = (a / b) * 100;
        label = a + ' is ' + value + '% of ' + b;
      }

      resultEl.textContent = 'Result: ' + value;
      pushHistory(label);
    }
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), htmlContent, 'utf8');
console.log('Build completed successfully: dist/index.html generated.');
