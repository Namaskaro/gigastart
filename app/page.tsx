'use client';

import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    async function sendRequest() {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test: true }),
      });
      const data = await res.json();
      console.log('Ответ API:', data);
    }

    sendRequest();
  }, []);

  return <div>Отправляю запрос...</div>;
}
