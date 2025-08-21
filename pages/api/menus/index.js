import prisma from '../../../src/server/prisma';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { title, dateFrom, dateTo, dishIds = [] } = req.body || {};
    const menu = await prisma.menu.create({ data: { userId: BigInt(0), title, dateFrom: new Date(dateFrom), dateTo: new Date(dateTo) } });
    for (const id of dishIds) {
      await prisma.menuDish.create({ data: { menuId: menu.id, dishId: Number(id), plannedPortions: 1 } });
    }
    // Create empty shopping list (items will be generated on /shopping)
    await prisma.shoppingList.create({ data: { menuId: menu.id } });
    return res.json({ ok:true, id: menu.id });
  }
  res.status(405).end();
}
