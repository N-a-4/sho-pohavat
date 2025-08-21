import prisma from '../../src/server/prisma';
export default async function handler(req, res) {
  const items = await prisma.ingredient.findMany({ orderBy: { name: 'asc' } });
  res.json({ items });
}
