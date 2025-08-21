import { useEffect, useState } from 'react';

export default function Recipes() {
  const [ingredients, setIngredients] = useState([]);
  const [name, setName] = useState('');
  const [rows, setRows] = useState([{ ingredientId:'', qty:'', unit:'' }]);
  const [desc, setDesc] = useState('');
  const [portions, setPortions] = useState(1);

  useEffect(()=>{
    fetch('/api/ingredients').then(r=>r.json()).then(d=>setIngredients(d.items || []));
  },[]);

  const addRow = () => setRows([...rows, { ingredientId:'', qty:'', unit:'' }]);
  const save = async () => {
    const res = await fetch('/api/dishes', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ title: name, description: desc, portions, items: rows })
    });
    const d = await res.json();
    if (d.ok) alert('Сохранено');
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Создать блюдо</h2>
        <label>Название</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Напр. Борщ" />
        <label>Порции</label>
        <input className="input" type="number" value={portions} onChange={e=>setPortions(+e.target.value||1)} />
        <div className="grid">
          {rows.map((r,i)=>(
            <div className="row" key={i}>
              <select className="select" value={r.ingredientId} onChange={e=>{
                const v = e.target.value; const copy=[...rows]; copy[i].ingredientId=v; setRows(copy);
              }}>
                <option value="">Ингредиент…</option>
                {ingredients.map(it=>(<option key={it.id} value={it.id}>{it.name}</option>))}
              </select>
              <input className="input" style={{width:100}} placeholder="Кол-во" value={r.qty} onChange={e=>{
                const copy=[...rows]; copy[i].qty=e.target.value; setRows(copy);
              }}/>
              <input className="input" style={{width:120}} placeholder="ед. (г/мл/шт/…)" value={r.unit} onChange={e=>{
                const copy=[...rows]; copy[i].unit=e.target.value; setRows(copy);
              }}/>
            </div>
          ))}
          <button className="btn" onClick={addRow}>+ Ингредиент</button>
        </div>
        <label>Рецепт (текст)</label>
        <textarea className="input" rows={5} value={desc} onChange={e=>setDesc(e.target.value)} />
        <div style={{marginTop:12}}>
          <button className="btn" onClick={save}>Сохранить блюдо</button>
        </div>
      </div>
    </div>
  );
}
