import prisma from "../src/database";

beforeAll(async () => {
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE tickets RESTART IDENTITY CASCADE;`);
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE events RESTART IDENTITY CASCADE;`);
});

beforeEach(async () => {
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE tickets RESTART IDENTITY CASCADE;`);
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE events RESTART IDENTITY CASCADE;`);
});

afterAll(async () => {
  await prisma.$disconnect();
});
