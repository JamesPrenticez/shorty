import express from "express";

const app = express();
const PORT = process.env.PORT || 4400;

app.get("/", (req, res) => {
  res.send("✅ Express backend is working!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});