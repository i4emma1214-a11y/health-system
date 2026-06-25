/**
 * 智慧健康風險評估決策樹
 * 多層分支邏輯：睡眠時數 -> 步數 -> 心情分數
 */
function calculateRiskLevel(sleepHours, steps, moodScore) {
  // 第一層判斷：睡眠時數 (以 5.5 小時與 7 小時為分界)
  if (sleepHours < 5.5) {
    if (steps < 3500) {
      return moodScore <= 4 ? '高風險' : '中風險';
    } else {
      return moodScore <= 4 ? '中風險' : '中風險';
    }
  } else if (sleepHours >= 5.5 && sleepHours < 7.0) {
    if (steps < 6000) {
      return moodScore <= 4 ? '中風險' : '中風險';
    } else {
      return moodScore <= 5 ? '中風險' : '低風險';
    }
  } else {
    if (steps >= 6000) {
      return moodScore >= 5 ? '低風險' : '中風險';
    } else {
      return moodScore <= 4 ? '中風險' : '低風險';
    }
  }
}

module.exports = { calculateRiskLevel };
