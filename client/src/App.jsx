import { useEffect, useState } from 'react';
import api from './api/axios';

export default function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>DevTrack</h1>

      {health && (
        <p>
          API: {health.status} · Database: {health.database}
        </p>
      )}

      {error && <p>Could not reach API: {error}</p>}

      {!health && !error && <p>Checking API…</p>}
    </main>
  );
}