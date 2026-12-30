import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Express API is running");
});

app.get("/profiles", (_req, res) => {
  res.status(200).json({
    data: {
      name: "john",
      age: 20,
    },
  });
});

export default app;
