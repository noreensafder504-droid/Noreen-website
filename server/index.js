import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";
import { appendFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json({ limit: "20kb" }));

// tiny in-memory rate limit: 5 requests / 10 min / IP
const hits = new Map();
const limited = (ip) => {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
};

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/api/contact", async (req, res) => {
  if (limited(req.ip)) return res.status(429).json({ error: "Too many requests. Please try again later." });
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot
  const d = {
    name: clean(b.name, 100), email: clean(b.email, 200),
    topic: clean(b.topic, 60), message: clean(b.message, 4000),
  };
  const errors = {};
  if (!d.name) errors.name = "Name is required.";
  if (!EMAIL.test(d.email)) errors.email = "Enter a valid email address.";
  if (!d.topic) errors.topic = "Select what this is about.";
  if (d.message.length < 20) errors.message = "Please share a little more detail (20+ characters).";
  if (Object.keys(errors).length) return res.status(400).json({ error: "Please fix the highlighted fields.", errors });

  try {
    if (process.env.SMTP_HOST) {
      const tx = nodemailer.createTransport({
        host: process.env.SMTP_HOST, port: +(process.env.SMTP_PORT || 587),
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await tx.sendMail({
        from: process.env.SMTP_USER, to: process.env.CONTACT_TO || process.env.SMTP_USER,
        replyTo: d.email, subject: `Portfolio message from ${d.name} (${d.topic})`,
        text: `Name: ${d.name}\nEmail: ${d.email}\nTopic: ${d.topic}\n\n${d.message}`,
      });
    } else {
      await appendFile(path.join(__dirname, "messages.jsonl"), JSON.stringify({ ...d, at: new Date().toISOString() }) + "\n");
    }
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not send your message. Please email noreensafder504@gmail.com directly." });
  }
});

if (process.env.NODE_ENV === "production") {
  const dist = path.join(__dirname, "../dist");
  app.use(express.static(dist));
  app.get("*", (_, res) => res.sendFile(path.join(dist, "index.html")));
}
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
