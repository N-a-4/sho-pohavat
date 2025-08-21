import prisma from '../../../src/server/prisma';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const items = await prisma.dish.findMany({ orderBy: { id: 'desc' } });
    return res.json({ items });
  }
  if (req.method === 'POST') {
    const { title, description, portions = 1, items = [] } = req.body || {};
    const dish = await prisma.dish.create({ data: { userId: BigInt(0), title, description, portions } });
    for (const it of items) {
      const ingredientId = Number(it.ingredientId);
      const qty = parseFloat(it.qty || '0') || 0;
      // Try to map unit code
      const unit = await prisma.unit.findFirst({ where: { code: (it.unit||'').toLowerCase() } });
      const unitId = unit ? unit.id : (await prisma.unit.findFirst({ where: { code: 'pcs' } })).id;
      await prisma.dishItem.create({ data: { dishId: dish.id, ingredientId, quantity: qty, unitId } });
    }
    return res.json({ ok: true, id: dish.id });
  }
  res.status(405).end();
}
