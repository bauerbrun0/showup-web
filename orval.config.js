import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: "./api.json",
    output: {
      target: "./src/api/index.ts",
      schemas: "./src/api/model",
      client: "react-query",
      baseUrl: "http://localhost:8000/api",
    },
  },
});
