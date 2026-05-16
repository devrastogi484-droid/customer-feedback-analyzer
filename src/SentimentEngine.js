const positiveWords = [
  'good', 'great', 'excellent', 'amazing', 'awesome', 'fantastic',
  'wonderful', 'best', 'love', 'perfect', 'happy', 'satisfied',
  'recommend', 'delicious', 'fresh', 'quality', 'nice', 'superb',
  'outstanding', 'brilliant', 'helpful', 'fast', 'easy', 'smooth',
  'beautiful', 'clean', 'reliable', 'worth', 'impressed', 'pleased'
];

const negativeWords = [
  'bad', 'terrible', 'awful', 'horrible', 'worst', 'hate', 'poor',
  'disappointing', 'disappointed', 'disgusting', 'waste', 'broken',
  'useless', 'slow', 'difficult', 'nasty', 'cheap', 'fake', 'fraud',
  'refund', 'return', 'damaged', 'defective', 'misleading', 'bitter',
  'stale', 'expired', 'disgusted', 'unhappy', 'pathetic'
];

export const analyzeSentiment = (text) => {
  if (!text) return 'Neutral';
  const words = text.toLowerCase().split(/\s+/);
  let score = 0;
  words.forEach(word => {
    if (positiveWords.includes(word)) score++;
    if (negativeWords.includes(word)) score--;
  });
  if (score > 0) return 'Positive';
  if (score < 0) return 'Negative';
  return 'Neutral';
};

export const getKeywords = (reviews) => {
  const wordCount = {};
  const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on',
    'at', 'to', 'for', 'of', 'with', 'is', 'it', 'this', 'that',
    'was', 'are', 'be', 'have', 'had', 'has', 'not', 'i', 'my',
    'they', 'we', 'you', 'he', 'she', 'so', 'as', 'if', 'its',
    'from', 'by', 'about', 'just', 'very', 'got', 'get', 'one'
  ];

  reviews.forEach(review => {
    if (!review) return;
    const words = review.toLowerCase().split(/\s+/);
    words.forEach(word => {
      const clean = word.replace(/[^a-z]/g, '');
      if (clean.length > 3 && !stopWords.includes(clean)) {
        wordCount[clean] = (wordCount[clean] || 0) + 1;
      }
    });
  });

  return Object.entries(wordCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));
};

export const getRatingDistribution = (ratings) => {
  const dist = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
  ratings.forEach(r => {
    const key = String(Math.round(r));
    if (dist[key] !== undefined) dist[key]++;
  });
  return Object.entries(dist).map(([star, count]) => ({ star: `${star} ⭐`, count }));
};

export const getSentimentOverTime = (data) => {
  const monthly = {};
  data.forEach(({ date, sentiment }) => {
    if (!date) return;
    const month = date.substring(0, 7);
    if (!monthly[month]) monthly[month] = { Positive: 0, Negative: 0, Neutral: 0 };
    monthly[month][sentiment]++;
  });
  return Object.entries(monthly)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12)
    .map(([month, counts]) => ({ month, ...counts }));
};