const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const blogsRouter = require("./routes/blogs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));



app.use("/blogs", blogsRouter);

app.get("/", (req, res) => {
  res.send("Server is working 🚀");
});

const MONGO_URI = "mongodb://127.0.0.1:27017/blogdb";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
