import crypto from 'crypto';
import prisma from '../../../src/server/prisma';

function checkTelegramAuth(initData) {
  const urlParams = new URLSearchParams(initData);
  const dataCheckString = Array.from(urlParams.entries())
    .filter(([key]) => key !== 'hash')
    .sort(([a],[b]) => a.localeCompare(b))
    .map(([k,v]) => `${k}=${v}`)
    .join('\n');
  const hash = urlParams.get('hash');
  const secret = crypto.createHash('sha256').update(process.env.BOT_TOKEN).digest();
  const hmac = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');
  return hmac === hash ? Object.fromEntries(urlParams) : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { initData } = req.body || {};
  try {
    const data = checkTelegramAuth(initData || '');
    if (!data) return res.status(401).json({ ok:false });
    const userData = JSON.parse(data.user);
    const id = BigInt(userData.id);
    const user = await prisma.user.upsert({
      where: { id },
      update: { name: userData.first_name || null, username: userData.username || null },
      create: { id, name: userData.first_name || null, username: userData.username || null },
    });
    res.json({ ok:true, user });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok:false });
  }
}
