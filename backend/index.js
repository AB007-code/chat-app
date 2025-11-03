import e from "express";
import cors from "cors";
import http from "http";
let app = e();

app.use((req, res, next) => {
  next();
});
app.get("/", (req, res) => {
  res.send("Welcome to the Chat App");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
