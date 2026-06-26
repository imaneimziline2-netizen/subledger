// tests/auth.test.js

import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";

beforeAll(async () => {
    await mongoose.connect("mongodb://localhost:27017/subledger");
});

afterAll(async () => {
    await mongoose.disconnect();
});

describe("GET /subscriptions", () => {
    const token =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhM2E2OTlkOTg1NzM3ZGFiZmFhZTNkNSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzgyNDg5ODA3LCJleHAiOjE3ODI1NzYyMDd9.59yjffU6GaB3BGuD7TrHkuPDL0vAnoTq2X12QVLMYWM";
    test("GET Subscriptions ", async () => {
        const response = await request(app)
            .get("/subscriptions")
            .set("Authorization", `Bearer ${token}`);

        // Code HTTP
        expect(response.statusCode).toBe(200);

        // Structure de la réponse
        expect(Array.isArray(response.body)).toBe(true);
    });
});
