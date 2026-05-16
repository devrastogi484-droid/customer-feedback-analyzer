import React, { useState } from 'react';
import FileUploader from './FileUploader';
import Dashboard from './Dashboard';

function App() {
  const [data, setData] = useState(null);

  const handleDataLoaded = (processedData) => {
    setData(processedData);
  };

  const handleReset = () => {
    setData(null);
  };

  return (
    <div>
      {!data ? (
        <FileUploader onDataLoaded={handleDataLoaded} />
      ) : (
        <Dashboard data={data} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;