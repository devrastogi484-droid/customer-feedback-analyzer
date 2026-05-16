import React, { useState } from 'react';
import {
  SentimentPieChart,
  RatingBarChart,
  KeywordsBarChart,
  SentimentLineChart,
} from './Charts';
import {
  getKeywords,
  getRatingDistribution,
  getSentimentOverTime,
} from './SentimentEngine';

const StatCard = ({ emoji, label, value, color }) => (
  <div style={{
    background: '#1e293b',
    borderRadius: '16px',
    padding: '24px',
    textAlign: 'center',
    border: `1px solid ${color}33`,
    flex: '1',
    minWidth: '150px',
  }}>
    <div style={{ fontSize: '36px' }}>{emoji}</div>
    <div style={{ fontSize: '32px', fontWeight: '800', color, marginTop: '8px' }}>
      {value}
    </div>
    <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>
      {label}
    </div>
  </div>
);

const Dashboard = ({ data, onReset }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const total = data.length;
  const positive = data.filter(d => d.sentiment === 'Positive').length;
  const negative = data.filter(d => d.sentiment === 'Negative').length;
  const neutral = data.filter(d => d.sentiment === 'Neutral').length;
  const avgRating = (data.reduce((a, b) => a + b.rating, 0) / total).toFixed(1);

  const sentimentPieData = [
    { name: 'Positive', value: positive },
    { name: 'Negative', value: negative },
    { name: 'Neutral', value: neutral },
  ];

  const ratingData = getRatingDistribution(data.map(d => d.rating));
  const keywordData = getKeywords(data.map(d => d.text));
  const timeData = getSentimentOverTime(data.map(d => ({
    date: d.date,
    sentiment: d.sentiment,
  })));

  const filtered = data.filter(d => {
    const matchSearch = d.text.toLowerCase().includes(search.toLowerCase()) ||
      d.summary.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || d.sentiment === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', padding: '24px' }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '800',
            background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            📊 Customer Feedback Analyzer
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
            Amazon Reviews — Sentiment & Trend Analysis
          </p>
        </div>
        <button onClick={onReset} style={{
          background: 'transparent',
          border: '1px solid #38bdf8',
          color: '#38bdf8',
          padding: '10px 20px',
          borderRadius: '50px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '14px',
        }}>
          🔄 Upload New File
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <StatCard emoji="📝" label="Total Reviews" value={total} color="#38bdf8" />
        <StatCard emoji="😊" label="Positive" value={positive} color="#4ade80" />
        <StatCard emoji="😞" label="Negative" value={negative} color="#f87171" />
        <StatCard emoji="😐" label="Neutral" value={neutral} color="#fbbf24" />
        <StatCard emoji="⭐" label="Avg Rating" value={avgRating} color="#818cf8" />
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <SentimentPieChart data={sentimentPieData} />
        <RatingBarChart data={ratingData} />
        <KeywordsBarChart data={keywordData} />
        <SentimentLineChart data={timeData} />
      </div>

      {/* Search & Filter */}
      <div style={{
        background: '#1e293b',
        borderRadius: '16px',
        padding: '24px',
      }}>
        <p style={{ fontSize: '16px', fontWeight: '700', color: '#38bdf8', marginBottom: '16px' }}>
          🔍 Browse Reviews
        </p>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search reviews..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '50px',
              border: '1px solid #334155',
              background: '#0f172a',
              color: '#e2e8f0',
              fontSize: '14px',
              minWidth: '200px',
            }}
          />
          {['All', 'Positive', 'Negative', 'Neutral'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '10px 20px',
              borderRadius: '50px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '13px',
              background: filter === f
                ? 'linear-gradient(90deg, #38bdf8, #818cf8)'
                : '#334155',
              color: 'white',
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Reviews Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155' }}>
                {['Summary', 'Rating', 'Sentiment', 'Date'].map(h => (
                  <th key={h} style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    color: '#64748b',
                    fontWeight: '600',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 50).map((row, i) => (
                <tr key={i} style={{
                  borderBottom: '1px solid #1e293b',
                  transition: 'background 0.2s',
                }}>
                  <td style={{ padding: '12px 16px', color: '#e2e8f0', maxWidth: '300px' }}>
                    {row.summary || row.text.substring(0, 60) + '...'}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#fbbf24' }}>
                    {'⭐'.repeat(Math.round(row.rating))}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '50px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: row.sentiment === 'Positive' ? '#4ade8022'
                        : row.sentiment === 'Negative' ? '#f8717122' : '#fbbf2422',
                      color: row.sentiment === 'Positive' ? '#4ade80'
                        : row.sentiment === 'Negative' ? '#f87171' : '#fbbf24',
                    }}>
                      {row.sentiment}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#64748b' }}>{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;