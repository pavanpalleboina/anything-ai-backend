const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors");
const mongoose = require('mongoose');

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();
const PORT = 5001;

app.use(express.json());
app.use(cors({
  origin: "https://anything-ai-lilac.vercel.app",
  credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB is Connected Successfully'))
  .catch((error) => {
    console.log('MongoDB Connection is Error', error);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
