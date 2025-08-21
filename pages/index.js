import { useEffect, useState } from 'react';

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram && window.Telegram.WebApp) {
      const wa = window.Telegram.WebApp;
      wa.expand();
      try {
        const initData = wa.initData || '';
        fetch('/api/auth/init', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ initData }) })
          .then(r=>r.json()).then(d=>{ if(d.ok) setUser(d.user); });
      } catch(e){ console.error(e); }
    }
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>Шо похавать?</h1>
        <p className="tag">WebApp • MVP</p>
        <p>{user ? `Привет, ${user.name || ('user ' + user.id)}` : 'Загрузка...'}</p>
        <div className="flex">
          <a className="btn" href="/recipes">Создать блюдо</a>
          <a className="btn" href="/menu">Меню</a>
          <a className="btn" href="/shopping">Список покупок</a>
        </div>
      </div>
    </div>
  );
}
