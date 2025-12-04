import supertest from "supertest";
import app from "../src/index";
import prisma from "../src/database";
import { createEventData } from "./factories/events.factory";

const api = supertest(app);

beforeEach(async () => {
  await prisma.ticket.deleteMany();
  await prisma.event.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("GET /events", () => {
  it("deve retornar lista de eventos (array)", async () => {
    await prisma.event.create({ data: createEventData() });

    const result = await api.get("/events");

    expect(result.status).toBe(200);
    expect(Array.isArray(result.body)).toBe(true);
  });
});

describe("GET /events/:id", () => {
  it("deve retornar um evento por id", async () => {
    const event = await prisma.event.create({ data: createEventData() });

    const result = await api.get(`/events/${event.id}`);

    expect(result.status).toBe(200);
    expect(result.body.id).toBe(event.id);
  });

  it("deve retornar 404 se o evento não existir", async () => {
    const result = await api.get("/events/999999");
    expect(result.status).toBe(404);
  });
});

describe("POST /events", () => {
  it("deve criar um evento", async () => {
    const body = createEventData();

    const result = await api.post("/events").send(body);

    expect(result.status).toBe(201);
  });

  it("deve dar 409 caso name seja duplicado", async () => {
    const event = createEventData();
    await prisma.event.create({ data: event });

    const result = await api.post("/events").send(event);

    expect(result.status).toBe(409);
  });

  it("deve dar 422 se body for inválido", async () => {
    const result = await api.post("/events").send({
      name: "",
      date: "abc",
    });

    expect(result.status).toBe(422);
  });
});

describe("PUT /events/:id", () => {
  it("deve atualizar um evento existente", async () => {
    const event = await prisma.event.create({ data: createEventData() });

    const validBody = {
      name: "Evento Atualizado",
      date: new Date(Date.now() + 3000).toISOString(), // sempre válido
    };

    const result = await api.put(`/events/${event.id}`).send(validBody);

    expect(result.status).toBe(200);
  });

  it("deve retornar 404 se evento não existir", async () => {
    const result = await api.put("/events/999").send(createEventData());
    expect(result.status).toBe(404);
  });
});

describe("DELETE /events/:id", () => {
  it("deve deletar um evento existente", async () => {
    const event = await prisma.event.create({ data: createEventData() });

    const result = await api.delete(`/events/${event.id}`);

    expect(result.status).toBe(204); // correto segundo API Driven
  });

  it("deve retornar 404 se evento não existir", async () => {
    const result = await api.delete("/events/9999");
    expect(result.status).toBe(404);
  });
});
