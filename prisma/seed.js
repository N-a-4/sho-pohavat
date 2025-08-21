const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Units
  const units = [
    { code: 'g',   type: 'mass',   toBase: 1 },
    { code: 'kg',  type: 'mass',   toBase: 1000 },
    { code: 'ml',  type: 'volume', toBase: 1 },
    { code: 'l',   type: 'volume', toBase: 1000 },
    { code: 'pcs', type: 'count',  toBase: 1 },
    { code: 'tsp', type: 'volume', toBase: 5 },
    { code: 'tbsp',type: 'volume', toBase: 15 },
  ];

  for (const u of units) {
    await prisma.unit.upsert({
      where: { code: u.code },
      update: u,
      create: u,
    });
  }

  // Ingredients (basic)
  const ingr = ['Морковь', 'Лук', 'Картофель', 'Курица', 'Молоко', 'Мука', 'Яйцо', 'Соль', 'Сахар', 'Масло растительное']
  const pcs = await prisma.unit.findUnique({ where: { code: 'pcs' } });
  const g   = await prisma.unit.findUnique({ where: { code: 'g' } });
  const ml  = await prisma.unit.findUnique({ where: { code: 'ml' } });

  const categoryMap = {
    'Морковь': 'Овощи', 'Лук': 'Овощи', 'Картофель': 'Овощи',
    'Курица': 'Мясо', 'Молоко': 'Молочка',
    'Мука': 'Бакалея', 'Яйцо': 'Бакалея',
    'Соль': 'Бакалея', 'Сахар': 'Бакалея',
    'Масло растительное': 'Бакалея'
  };

  for (const name of ingr) {
    const unit = (name in {'Молоко':1}) ? ml : (name in {'Масло растительное':1} ? ml : (name in {'Соль':1,'Сахар':1,'Мука':1} ? g : pcs));
    await prisma.ingredient.upsert({
      where: { name },
      update: { category: categoryMap[name] },
      create: { name, defaultUnitId: unit.id, category: categoryMap[name] },
    });
  }

  console.log('Seed done.');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
