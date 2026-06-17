const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  console.log('Seed starting...');
  const salt = await bcrypt.genSalt(10);
  const password = await bcrypt.hash('Password@123', salt);

  // 1. Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@platform.com' },
    update: {},
    create: {
      name: 'System Administrator One',
      email: 'admin@platform.com',
      password: password,
      role: 'ADMIN',
      address: 'Main Office, Tech City'
    }
  });
  console.log('Admin created: admin@platform.com');

  // 2. Create Store Owners
  const owner1 = await prisma.user.upsert({
    where: { email: 'owner1@example.com' },
    update: {},
    create: {
      name: 'Michael Store Manager One',
      email: 'owner1@example.com',
      password: password,
      role: 'STORE_OWNER',
      address: '123 Market Street, Downtown'
    }
  });

  const owner2 = await prisma.user.upsert({
    where: { email: 'owner2@example.com' },
    update: {},
    create: {
      name: 'Sarah Retail Specialist Two',
      email: 'owner2@example.com',
      password: password,
      role: 'STORE_OWNER',
      address: '456 Plaza Avenue, Midtown'
    }
  });
  console.log('Owners created: owner1@example.com, owner2@example.com');

  // 3. Create Normal Users
  const user1 = await prisma.user.upsert({
    where: { email: 'user1@example.com' },
    update: {},
    create: {
      name: 'Normal Customer Account One',
      email: 'user1@example.com',
      password: password,
      role: 'NORMAL',
      address: '789 Residential Way, Suburbs'
    }
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'user2@example.com' },
    update: {},
    create: {
      name: 'Valued Shopper Account Two',
      email: 'user2@example.com',
      password: password,
      role: 'NORMAL',
      address: '101 Quiet Lane, Uptown'
    }
  });
  console.log('Users created: user1@example.com, user2@example.com');

  // 4. Create Dummy Stores
  const store1 = await prisma.store.create({
    data: {
      name: 'The Tech Emporium',
      email: 'contact@techemporium.com',
      address: 'Electronic Hub, Floor 1, Mall A',
      ownerId: owner1.id
    }
  });

  const store2 = await prisma.store.create({
    data: {
      name: 'Fresh Harvest Grocery',
      email: 'hello@freshharvest.com',
      address: 'Green Plaza, North Side',
      ownerId: owner1.id
    }
  });

  const store3 = await prisma.store.create({
    data: {
      name: 'Fashion Forward Boutique',
      email: 'style@fashionforward.com',
      address: 'Trendy Street, Block 5',
      ownerId: owner2.id
    }
  });
  console.log('Stores created: The Tech Emporium, Fresh Harvest Grocery, Fashion Forward Boutique');

  // 5. Add some ratings
  await prisma.rating.createMany({
    data: [
      { userId: user1.id, storeId: store1.id, rating: 5 },
      { userId: user2.id, storeId: store1.id, rating: 4 },
      { userId: user1.id, storeId: store2.id, rating: 4 },
      { userId: user2.id, storeId: store3.id, rating: 3 },
    ]
  });
  console.log('Initial ratings added.');

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
