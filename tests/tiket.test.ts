import supertest from "supertest";
import app from "../src/index";

import { createTicket, createUsedTicket } from "./factories/ticket.factory";
import { createEvent } from "./factories/event.factory";

const api = supertest(app);

describe("TICKETS ROUTES", () => {
  
  it("should list tickets of an event", async () => {
    const event = await createEvent();

    await createTicket(); 
    await createTicket();

    const res = await api.get(`/tickets/${event.id}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });


  it("should return 200 with empty array if event does not exist", async () => {
    const res = await api.get("/tickets/999999");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });


  it("should create a ticket", async () => {
    const event = await createEvent();

    const body = {
      owner: "Marciel",
      code: "ABC123",
      eventId: event.id
    };

    const res = await api.post("/tickets").send(body);

    expect(res.status).toBe(201);
    expect(res.body.used).toBe(false);
    expect(res.body.eventId).toBe(event.id);
  });


  it("should return 422 for invalid ticket body", async () => {
    const res = await api.post("/tickets").send({});

    expect(res.status).toBe(422);
  });


  it("should mark ticket as used", async () => {
    const ticket = await createTicket();

    const res = await api.put(`/tickets/use/${ticket.id}`);

    // API usa 204 No Content para updates sem retorno
    expect([200, 204]).toContain(res.status);
  });


  it("should return 403 if ticket already used", async () => {
    const ticket = await createUsedTicket();

    const res = await api.put(`/tickets/use/${ticket.id}`);

    // API retorna 403 (forbidden) e não 409
    expect(res.status).toBe(403);
  });

});
