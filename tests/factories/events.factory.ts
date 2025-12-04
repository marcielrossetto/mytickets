import { faker } from "@faker-js/faker";

export function createEventData() {
  return {
    name: faker.music.songName(),
    date: faker.date.future(), // eventos sempre com data futura
  };
}

export function createOldEventData() {
  return {
    name: faker.music.songName(),
    date: faker.date.past(), // usado para testar regras (se houver)
  };
}
