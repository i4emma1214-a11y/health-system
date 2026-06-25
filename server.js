const express = require('express');
const db = require('./database');
const { calculateRiskLevel } = require('./decisionTree');

const app = express(); // ✨ 只保留這一個宣告就好！

app.use(express.json());
app.use(express.static('public')); // 讓伺服器去 public 資料夾找網頁



// 1. GET /health-logs : 取得所有健康日誌紀錄
app.get('/health-logs', (req, res) => {
  const sql = 'SELECT * FROM health_logs ORDER BY log_date DESC';
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 2. POST /health-logs : 新增一筆健康日誌（自動計算風險等級並寫入）
app.post('/health-logs', (req, res) => {
  const { log_date, sleep_hours, steps, mood_score } = req.body;
  
  if (!log_date || sleep_hours == null || steps == null || mood_score == null) {
    return res.status(400).json({ error: '請填寫所有必要欄位' });
  }

  const risk_level = calculateRiskLevel(Number(sleep_hours), Number(steps), Number(mood_score));

  const sql = `INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) 
               VALUES (?, ?, ?, ?, ?)`;
  
  db.run(sql, [log_date, sleep_hours, steps, mood_score, risk_level], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, log_date, sleep_hours, steps, mood_score, risk_level });
  });
});

// 3. GET /health-logs/risk : 依決策樹邏輯計算並回傳目前風險等級
app.get('/health-logs/risk', (req, res) => {
  const { sleep_hours, steps, mood_score } = req.query;
  if (sleep_hours == null || steps == null || mood_score == null) {
    return res.status(400).json({ error: '請提供完整的評估參數' });
  }
  const risk = calculateRiskLevel(Number(sleep_hours), Number(steps), Number(mood_score));
  res.json({ risk_level: risk });
});

// 啟動伺服器
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`伺服器已啟動：http://localhost:${PORT}`);
});
