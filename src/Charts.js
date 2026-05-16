import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#4ade80', '#f87171', '#fbbf24', '#38bdf8', '#818cf8'];

const cardStyle = {
  background: '#1e293b',
  borderRadius: '16px',
  padding: '24px',
  marginBottom: '24px',
};

const titleStyle = {
  fontSize: '16px',
  fontWeight: '700',
  color: '#38bdf8',
  marginBottom: '20px',
};

export const SentimentPieChart = ({ data }) => (
  <div style={cardStyle}>
    <p style={titleStyle}>😊 Sentiment Distribution</p>
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export const RatingBarChart = ({ data }) => (
  <div style={cardStyle}>
    <p style={titleStyle}>⭐ Rating Distribution</p>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="star" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #38bdf8' }}
        />
        <Bar dataKey="count" fill="#38bdf8" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const KeywordsBarChart = ({ data }) => (
  <div style={cardStyle}>
    <p style={titleStyle}>🔑 Top Keywords in Reviews</p>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis type="number" stroke="#94a3b8" />
        <YAxis dataKey="word" type="category" stroke="#94a3b8" width={80} />
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #818cf8' }}
        />
        <Bar dataKey="count" fill="#818cf8" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const SentimentLineChart = ({ data }) => (
  <div style={cardStyle}>
    <p style={titleStyle}>📈 Sentiment Trend Over Time</p>
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #38bdf8' }}
        />
        <Legend />
        <Line type="monotone" dataKey="Positive" stroke="#4ade80" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Negative" stroke="#f87171" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Neutral" stroke="#fbbf24" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);