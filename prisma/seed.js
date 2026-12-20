const { PrismaClient } = require('@prisma/client');
const argon2 = require('argon2');

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !username || !password) {
    throw new Error('ADMIN_EMAIL, ADMIN_USERNAME, and ADMIN_PASSWORD are required');
  }

  const passwordHash = await argon2.hash(password);
  await prisma.user.upsert({
    where: { email },
    update: { username, name: 'Administrator', passwordHash, role: 'ADMIN', status: 'active' },
    create: { email, username, name: 'Administrator', passwordHash, role: 'ADMIN', status: 'active' },
  });

  console.log(`Admin user ready: ${email}`);
}

main().finally(() => prisma.$disconnect());
