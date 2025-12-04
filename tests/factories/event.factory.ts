import { faker } from "@faker-js/faker";
import prisma from "../../src/database";

export async function createEvent() {
  return prisma.event.create({
    data: {
      name: faker.commerce.productName(),
      date: faker.date.future().toISOString(),
    },
  });
}

export async function createPastEvent() {
  return prisma.event.create({
    data: {
      name: faker.commerce.productName(),
      date: faker.date.past().toISOString(),
    },
  });
}
