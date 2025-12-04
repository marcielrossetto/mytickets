import { faker } from "@faker-js/faker";
import prisma from "../../src/database";
import { createEvent } from "./event.factory";

export async function createTicket() {
  const event = await createEvent();

  return prisma.ticket.create({
    data: {
      owner: faker.name.fullName(),
      code: faker.datatype.uuid(),
      eventId: event.id,
      used: false,
    },
  });
}

export async function createUsedTicket() {
  const event = await createEvent();

  return prisma.ticket.create({
    data: {
      owner: faker.name.fullName(),
      code: faker.datatype.uuid(),
      eventId: event.id,
      used: true,
    },
  });
}
