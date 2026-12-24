const { expect } = require("chai");
const request = require("supertest");

const app = require("../src/app");

describe("Notes API", () => {
  describe("GET /api/health", () => {
    it("should return a successful health response", async () => {
      const response = await request(app).get("/api/health");

      expect(response.status).to.equal(200);
      expect(response.body.success).to.equal(true);
      expect(response.body.message).to.equal("Notes API is running");
      expect(response.body.timestamp).to.be.a("string");
    });
  });

  describe("Malformed JSON", () => {
    it("should return a safe 400 response", async () => {
      const response = await request(app)
        .post("/api/health")
        .set("Content-Type", "application/json")
        .send('{"password":"TEST_SECRET_123",}');

      expect(response.status).to.equal(400);
      expect(response.body.success).to.equal(false);
      expect(response.body.message).to.equal("Invalid JSON request body");
    });
  });

  describe("Unknown routes", () => {
    it("should return a 404 response", async () => {
      const response = await request(app).get("/api/does-not-exist");

      expect(response.status).to.equal(404);
      expect(response.body.success).to.equal(false);
    });
  });
});
