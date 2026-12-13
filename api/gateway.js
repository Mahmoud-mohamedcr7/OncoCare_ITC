import app from "../ai-backend/server.js";

export default function handler(req, res) {
  const route = new URL(req.url, "http://localhost").searchParams.get("route");
  if (route) req.url = "/api/" + route;
  return app(req, res);
}
