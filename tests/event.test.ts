import supertest from "supertest";
import app from "../src/index";
import { createEvent } from "./factories/event.factory";
import { faker } from "@faker-js/faker";

const api = supertest(app);

describe("EVENTS ROUTES", () => {

  it("should list all events", async () => {
    await createEvent();
    await createEvent();

    const res = await api.get("/events");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should return an event by id", async () => {
    const event = await createEvent();
    const res = await api.get(`/events/${event.id}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(event.id);
  });

  it("should return 404 if event not found", async () => {
    const res = await api.get("/events/999999");
    expect(res.status).toBe(404);
  });

  it("should create an event", async () => {
    const body = {
      name: faker.commerce.productName(), // 🔥 NOME ÚNICO GARANTIDO
      date: faker.date.future().toISOString(),
    };

    const res = await api.post("/events").send(body);

    expect(res.status).toBe(201);
  });

  it("should return 422 for invalid event body", async () => {
    const body = { name: "", date: "" };
    const res = await api.post("/events").send(body);

    expect(res.status).toBe(422);
  });

  it("should update an event", async () => {
    const event = await createEvent();

    const body = {
      name: faker.commerce.productName(), // 🔥 NOME SEMPRE ÚNICO
      date: faker.date.future().toISOString(),
    };

    const res = await api.put(`/events/${event.id}`).send(body);

    expect(res.status).toBe(200);
  });

  it("should return 404 when updating non-existent event", async () => {
    const body = {
      name: faker.commerce.productName(),
      date: faker.date.future().toISOString(),
    };

    const res = await api.put("/events/999999").send(body);

    expect(res.status).toBe(404);
  });

  it("should delete an event", async () => {
    const event = await createEvent();
    const res = await api.delete(`/events/${event.id}`);

    expect([200, 204]).toContain(res.status);
  });
});
