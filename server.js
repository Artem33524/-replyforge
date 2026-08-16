const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/api/generate", async (req, res) => {
  const { message, goal, style } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Message is required"
    });
  }

  const reply =
    `Понимаю вас. По поводу вашего вопроса — ` +
    `давайте подберём оптимальный вариант именно под вашу задачу. ` +
    `Могу подробно рассказать об условиях и предложить подходящий вариант.`;

  res.json({ reply });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ReplyForge running on port ${PORT}`);
});
