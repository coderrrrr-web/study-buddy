import express from "express";

const app = express();
app.use(express.json());

// Flashcard decks and Pomodoro study sessions are stored in Supabase.
app.get("/api/decks", (_req, res) => {
  res.json({ decks: [] });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "study-buddy" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("study-buddy api on " + port));
