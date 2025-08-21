import { useEffect, useState } from 'react';

export default function Shopping() {
  const [items, setItems] = useState([]);
  const [left, setLeft] = useState(0);

  useEffect(()=>{
    fetch('/api/shopping').then(r=>r.json()).then(d=>{
      setItems(d.items || []);
      setLeft((d.items||[]).filter(x=>!x.checked).length);
    });
  },[]);

  const toggle = async (id) => {
    const res = await fetch('/api/shopping/check', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ id }) });
    const d = await res.json();
    if (d.ok) {
      setItems(prev => prev.map(x => x.id === id ? { ...x, checked: !x.checked } : x));
      setLeft(prev => prev + (items.find(x=>x.id===id).checked ? 1 : -1));
    }
  };

  return (
    <div className="container">
      <div className="sticky">
        <h2>Список покупок</h2>
        <small>Осталось: {left}</small>
      </div>
      <div className="grid">
        {items.map(it=>(
          <div key={it.id} className="card">
            <div className="row">
              <input type="checkbox" className="check" checked={it.checked} onChange={()=>toggle(it.id)} />
              <div>{it.name} — {it.displayQty}</div>
            </div>
            <small>{it.category}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
