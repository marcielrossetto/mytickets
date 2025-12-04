import { faker } from "@faker-js/faker";

export function createTicketData(eventId: number) {
  return {
   owner: faker.name.findName(),   // ← substitui fullName()
    code: faker.datatype.uuid(),    // ← substitui string.uuid()
    eventId,
  };
}
