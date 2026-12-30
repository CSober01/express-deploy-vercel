import app from "./app.mjs";

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`API server is running on port ${port}`);
});
