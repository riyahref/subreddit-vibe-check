import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import redditHandler from "./api/reddit.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "api-reddit-dev-middleware",
      configureServer(server) {
        server.middlewares.use("/api/reddit", async (req, res) => {
          const url = new URL(
            req.url,
            `http://${req.headers.host || "localhost"}`,
          );
          const subreddit = url.searchParams.get("subreddit");

          const mockReq = { query: { subreddit } };
          const mockRes = {
            status(code) {
              res.statusCode = code;
              return this;
            },
            json(data) {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(data));
              return this;
            },
          };

          try {
            await redditHandler(mockReq, mockRes);
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 500, message: err.message }));
          }
        });
      },
    },
  ],
});
