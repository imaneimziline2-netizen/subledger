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

// ============================================
// TESTS: POST /users/register
// ============================================
describe("POST /users/register", () => {
    const fakeUserData = {
        name: `name-${Date.now()}`,
        email: `name-${Date.now()}`,
        password: "123",
        role: "user",
    };

    test("Inscription réussie", async () => {
        const response = await request(app)
            .post("/users/register")
            .send(fakeUserData);

        // Code HTTP
        expect(response.statusCode).toBe(201);

        // Structure de la réponse
        expect(response.body).toHaveProperty(
            "message",
            "Utilisateur créé avec succès",
        );
    });

    test("Email déjà existant", async () => {
        // Essayer de créer un deuxième avec le même email
        const response = await request(app)
            .post("/users/register")
            .send(fakeUserData);

        // Code HTTP
        expect(response.status).toBe(500);

        // Structure de la réponse
        expect(response.body).toHaveProperty("message", "email deja existe");
    });
});

// ============================================
// TESTS: POST /user/login
// ============================================
describe("POST /user/login", () => {
    const userData = {
        email: "ana@gmail.com",
        password: "12345678",
    };

    test("Connexion réussie", async () => {
        const response = await request(app).post("/users/login").send(userData);

        // Code HTTP
        // expect(response.statusCode).toBe(200);

        // Structure de la réponse
        expect(response.body).toHaveProperty("message", "login success");
        expect(response.body).toHaveProperty("token");
    });

    test("Mot de passe incorrect", async () => {
        const response = await request(app).post("/users/login").send({
            email: userData.email,
            password: "wrongpassword",
        });

        // Code HTTP
        expect(response.status).toBe(400);

        // Structure de la réponse
        expect(response.body).toHaveProperty("message");
        expect(response.body.message).toBe("password inncorect");

        // Règle métier: Pas de token avec mauvais mot de passe
        expect(response.body).not.toHaveProperty("token");
    });
});
