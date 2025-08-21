import { useEffect, useState } from 'react';

export default function MenuPage() {
  const [dishes, setDishes] = useState([]);
  const [selected, setSelected] = useState([]);
  const [title, setTitle] = useState('Меню на неделю');
  const [from, setFrom] = useState(new Date().toISOString().slice(0,10));
  const [to, setTo] = useState(new Date(Date.now()+6*864e5).toISOString().slice(0,10));

  useEffect(()=>{ fetch('/api/dishes').then(r=>r.json()).then(d=>setDishes(d.items||[])); },[]);

  const toggle = (id)=>{
    setSelected(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  };

  const save = async ()=>{
    const res = await fetch('/api/menus',{ method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ title, dateFrom: from, dateTo: to, dishIds: selected })});
    const d = await res.json();
    if (d.ok) alert('Меню сохранено');
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Меню</h2>
        <label>Название</label>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
        <div className="row">
          <div>
            <label>От</label>
            <input className="input" type="date" value={from} onChange={e=>setFrom(e.target.value)} />
          </div>
          <div>
            <label>До</label>
            <input className="input" type="date" value={to} onChange={e=>setTo(e.target.value)} />
          </div>
        </div>
        <h3>Блюда</h3>
        <div className="grid">
          {dishes.map(d=>(
            <div key={d.id} className="row">
              <input type="checkbox" className="check" checked={selected.includes(d.id)} onChange={()=>toggle(d.id)} />
              <div>{d.title}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:12}}>
          <a className="btn" href="/shopping">Перейти к списку покупок</a>
          <button className="btn" onClick={save}>Сохранить меню</button>
        </div>
      </div>
    </div>
  );
}
