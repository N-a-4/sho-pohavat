import prisma from '../../../src/server/prisma';

function fmtQty(qty, type){
  if (type === 'count') return `${Math.round(qty)} шт`;
  if (type === 'mass') {
    if (qty >= 1000) return `${(qty/1000).toFixed(1)} кг`;
    return `${Math.round(qty)} г`;
  }
  if (type === 'volume') {
    if (qty >= 1000) return `${(qty/1000).toFixed(1)} л`;
    return `${Math.round(qty)} мл`;
  }
  return String(qty);
}

export default async function handler(req, res) {
  // Take latest menu
  const menu = await prisma.menu.findFirst({ orderBy: { id:'desc' }, include: { dishes:true } });
  if (!menu) return res.json({ items: [] });

  // Aggregate items from dishes
  const links = await prisma.menuDish.findMany({ where: { menuId: menu.id } });
  const dishIds = links.map(l=>l.dishId);
  const items = await prisma.dishItem.findMany({ where: { dishId: { in: dishIds } }, include: { ingredient:true, unit:true, dish:true } });

  // Sum by ingredient -> base units
  const unitMap = await prisma.unit.findMany();
  const byCode = {}; unitMap.forEach(u=>byCode[u.id]=u);

  const totals = new Map();
  for (const it of items) {
    const planned = it.dish ? 1 /* plannedPortions=1 in MVP */ : 1;
    const adj = it.quantity * planned / (it.dish?.portions || 1);
    const baseQty = adj * byCode[it.unitId].toBase;
    const key = it.ingredientId;
    totals.set(key, (totals.get(key) || 0) + baseQty);
  }

  const list = [];
  for (const [ingredientId, qty] of totals.entries()) {
    const ing = await prisma.ingredient.findUnique({ where: { id: ingredientId }, include: { defaultUnit:true } });
    list.push({
      id: ingredientId,
      name: ing.name,
      category: ing.category || 'Разное',
      displayQty: fmtQty(qty, ing.defaultUnit.type),
      checked: false
    });
  }
  list.sort((a,b)=> a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  res.json({ items: list });
}
