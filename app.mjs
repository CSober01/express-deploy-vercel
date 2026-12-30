import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./utils/db.mjs";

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

app.post("/posts", async (req, res) => {
  const post = req.body;
  const isObject = post !== null && typeof post === "object" && !Array.isArray(post);
  const validText = (value) => typeof value === "string" && value.trim().length > 0;
  const validForeignKey = (value) =>
    value === undefined || value === null || (Number.isInteger(value) && value > 0);

  if (
    !isObject ||
    !validText(post.title) ||
    !validText(post.image) ||
    !validText(post.content) ||
    (post.description !== undefined && post.description !== null && typeof post.description !== "string") ||
    !validForeignKey(post.category_id) ||
    !validForeignKey(post.status_id)
  ) {
    return res.status(400).json({
      message: "title, image, and content are required; category_id and status_id must be positive integers or null",
    });
  }

  const query = `
    INSERT INTO posts (title, image, category_id, description, content, status_id)
    VALUES ($1, $2, $3, $4, $5, $6)
  `;
  const values = [
    post.title.trim(),
    post.image.trim(),
    post.category_id ?? null,
    post.description ?? null,
    post.content,
    post.status_id ?? null,
  ];

  try {
    await pool.query(query, values);
    return res.status(201).json({ message: "Created post successfully" });
  } catch (error) {
    console.error("Could not create post:", error.message);
    return res.status(500).json({
      message: "Server could not create post because database connection",
    });
  }
});

export default app;

