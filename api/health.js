export default function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return res.status(200).json({
    status: "ok",
    service: "omnia-api",
    version: "0.3.0",
    capabilities: { health: true, accounts: false, cloudStorage: false, transcription: false, aiResearch: false },
    message: "Backend health endpoint is online. User data remains in the browser."
  });
}
