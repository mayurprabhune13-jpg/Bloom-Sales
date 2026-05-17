import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create default Organization
  const org = await prisma.organization.upsert({
    where: { slug: 'reliance' },
    update: {},
    create: {
      slug: 'reliance',
      name: 'Reliance Retail',
      primary_color: '#0066ff',
    },
  });

  // Create Manager
  const manager = await prisma.user.upsert({
    where: { phone: '1234567890' },
    update: {},
    create: {
      name: 'Admin Manager',
      role: 'Manager',
      phone: '1234567890',
      employee_id: 'EMP-M-001',
      region: 'North',
      org_id: org.id,
    },
  });

  // Create Salesperson
  await prisma.user.upsert({
    where: { phone: '0987654321' },
    update: {},
    create: {
      name: 'John Sales',
      role: 'Salesperson',
      phone: '0987654321',
      employee_id: 'EMP-S-001',
      region: 'North',
      manager_id: manager.id,
      org_id: org.id,
    },
  });

  // Create Retailers
  await prisma.retailer.upsert({
    where: { retailer_id: 'RET-001' },
    update: {},
    create: {
      retailer_id: 'RET-001',
      shop_name: 'Kirana King',
      owner_name: 'Ramesh Gupta',
      phone: '1111111111',
      address: '123 Main St, City Center',
      lat: 22.7196,
      lng: 75.8577,
      category: 'Grocery',
      distributor: 'Distributor A',
      route: 'Route 1',
      credit_limit: 50000,
      org_id: org.id,
    },
  });

  await prisma.retailer.upsert({
    where: { retailer_id: 'RET-002' },
    update: {},
    create: {
      retailer_id: 'RET-002',
      shop_name: 'Super Mart',
      owner_name: 'Suresh Kumar',
      phone: '2222222222',
      address: '456 MG Road, Market Area',
      lat: 22.7206,
      lng: 75.8587,
      category: 'Supermarket',
      distributor: 'Distributor A',
      route: 'Route 1',
      credit_limit: 100000,
      org_id: org.id,
    },
  });

  // Create Products
  await prisma.product.upsert({
    where: { sku: 'SKU-001' },
    update: {},
    create: {
      sku: 'SKU-001',
      name: 'Premium Tea 500g',
      mrp: 250,
      distributor_price: 200,
      stock: 1000,
      org_id: org.id,
    },
  });

  await prisma.product.upsert({
    where: { sku: 'SKU-002' },
    update: {},
    create: {
      sku: 'SKU-002',
      name: 'Coffee Powder 200g',
      mrp: 350,
      distributor_price: 280,
      stock: 500,
      org_id: org.id,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
