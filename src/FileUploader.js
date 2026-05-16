import React, { useState } from 'react';
import Papa from 'papaparse';
import { analyzeSentiment } from './SentimentEngine';

const FileUploader = ({ onDataLoaded }) => {
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    setLoading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const raw = results.data.slice(0, 2000);
        const processed = raw.map((row) => ({
          id: row.Id || row.id || '',
          rating: parseFloat(row.Score || row.rating || row.Rating || 0),
          text: row.Text || row.text || row.review || '',
          summary: row.Summary || row.summary || '',
          date: row.Time
            ? new Date(parseInt(row.Time) * 1000).toISOString().split('T')[0]
            : row.Date || row.date || '',
          sentiment: analyzeSentiment(row.Text || row.text || ''),
        }));
        onDataLoaded(processed);
        setLoading(false);
      },
    });
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    }}>
      <div style={{
        background: '#1e293b',
        border: '2px dashed #38bdf8',
        borderRadius: '20px',
        padding: '60px 80px',
        textAlign: 'center',
        maxWidth: '500px',
        width: '90%',
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>📊</div>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '800',
          color: '#38bdf8',
          marginBottom: '10px',
        }}>
          Customer Feedback Analyzer
        </h1>
        <p style={{ color: '#94a3b8', marginBottom: '30px', fontSize: '15px' }}>
          Upload your Amazon Reviews CSV file to analyze customer sentiment
        </p>

        <label style={{
          display: 'inline-block',
          background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
          color: 'white',
          padding: '14px 36px',
          borderRadius: '50px',
          cursor: 'pointer',
          fontWeight: '700',
          fontSize: '16px',
          transition: 'opacity 0.2s',
        }}>
          {loading ? '⏳ Processing...' : '📂 Upload CSV File'}
          <input
            type="file"
            accept=".csv"
            onChange={handleFile}
            style={{ display: 'none' }}
          />
        </label>

        {fileName && !loading && (
          <p style={{ marginTop: '20px', color: '#4ade80', fontSize: '14px' }}>
            ✅ {fileName} loaded successfully!
          </p>
        )}

        {loading && (
          <p style={{ marginTop: '20px', color: '#fbbf24', fontSize: '14px' }}>
            ⏳ Analyzing {fileName}... please wait
          </p>
        )}

        <p style={{ marginTop: '30px', color: '#475569', fontSize: '12px' }}>
          Supports Amazon Fine Food Reviews dataset from Kaggle
        </p>
      </div>
    </div>
  );
};

export default FileUploader;