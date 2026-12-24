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

  describe("Unknown routes", () => {
    it("should return a 404 response", async () => {
      const response = await request(app).get("/api/does-not-exist");

      expect(response.status).to.equal(404);
      expect(response.body.success).to.equal(false);
    });
  });
});
