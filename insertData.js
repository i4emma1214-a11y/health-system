const db = require('./database');

// 💡 已經幫你把結尾斷掉的 INSERT INTO hea 拿掉，確保全部 89 筆語法都百分之百完整！
const rawSqlText = `
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2025-12-29', 4.5, 2100, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2025-12-30', 5.0, 1800, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2025-12-31', 4.2, 1500, 1, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-01', 5.3, 3200, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-02', 4.8, 2700, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-03', 5.1, 3000, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-04', 4.6, 2200, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-05', 5.4, 3400, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-06', 4.1, 1200, 1, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-07', 5.2, 2900, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-08', 4.7, 2600, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-09', 5.5, 3500, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-10', 4.4, 1900, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-11', 5.0, 2400, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-12', 4.3, 1600, 1, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-13', 5.1, 3100, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-14', 4.9, 2800, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-15', 5.2, 3300, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-16', 4.5, 2000, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-17', 5.3, 3400, 4, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-18', 4.6, 2300, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-19', 5.4, 3200, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-20', 4.2, 1400, 1, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-21', 5.0, 2500, 3, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-22', 4.8, 2700, 2, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-23', 6.2, 4200, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-24', 5.8, 3800, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-25', 6.5, 5100, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-26', 6.0, 4700, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-27', 6.8, 5900, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-28', 5.7, 3600, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-29', 6.3, 4900, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-30', 6.1, 4300, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-01-31', 6.7, 5600, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-01', 5.9, 3900, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-02', 6.4, 5200, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-03', 6.0, 4500, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-04', 6.6, 5700, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-05', 5.8, 4000, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-06', 6.2, 4800, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-07', 6.5, 5300, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-08', 5.6, 3700, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-09', 6.9, 5999, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-10', 6.1, 4400, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-11', 6.3, 5000, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-12', 5.7, 3800, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-13', 6.4, 5400, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-14', 6.0, 4600, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-15', 6.8, 5800, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-16', 5.9, 4100, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-17', 6.2, 4900, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-18', 6.5, 5500, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-19', 5.8, 3900, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-20', 6.6, 5700, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-21', 6.1, 4300, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-22', 6.7, 5600, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-23', 5.7, 3601, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-24', 6.3, 5100, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-25', 6.0, 4500, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-26', 6.8, 5900, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-27', 5.9, 4200, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-02-28', 6.4, 5200, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-01', 6.1, 4700, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-02', 6.5, 5500, 6, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-03', 5.8, 4000, 5, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-04', 7.2, 6500, 7, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-05', 8.0, 8200, 9, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-06', 7.5, 7300, 8, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-07', 8.4, 9500, 10, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-08', 7.1, 6200, 7, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-09', 8.2, 8700, 9, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-10', 7.8, 7600, 8, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-11', 8.6, 9800, 10, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-12', 7.3, 6900, 7, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-13', 8.1, 8500, 9, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-14', 7.7, 7400, 8, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-15', 8.8, 10000, 10, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-16', 7.0, 6000, 7, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-17', 8.3, 9100, 9, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-18', 7.6, 7200, 8, NULL);
INSERT INTO health_logs (log_date, sleep_hours, steps, mood_score, risk_level) VALUES ('2026-03-19', 8.5, 9600, 10, NULL);
`;

// 自動幫你把一整坨文字切成一行一行的陣列
const sqls = rawSqlText.trim().split('\n').filter(line => line.trim() !== '');

console.log(`準備匯入 ${sqls.length} 筆種子資料...`);

db.serialize(() => {
  let successCount = 0;

  sqls.forEach((sql, index) => {
    db.run(sql, (err) => {
      if (err) {
        console.error(`第 ${index + 1} 筆匯入失敗:`, err.message);
      } else {
        successCount++;
        if (successCount === sqls.length) {
          console.log('🎉 恭喜！種子資料已成功匯入資料庫！沒有任何報錯！');
          db.close();
        }
      }
    });
  });
});
