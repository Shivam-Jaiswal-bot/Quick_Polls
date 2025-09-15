const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Poll = require("./models/Poll");
const {connectToMongoDb} = require('./views/connect')

// Connecting to the Mongoose
mongoose.connect("mongodb+srv://Shivam_Quick_Polls:1%40%232%40%23Ss@shivamquickpolls.uu84ss0.mongodb.net/")
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.error("MongoDB connection error:", err));



const app = express();
const PORT = 8004;

// MiddleWare
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set the views folder and EJS as the view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Static folder
app.use(express.static(path.join(__dirname, "public")));

// Routes
const pollRoutes = require("./routes/poll");
app.use("/polls", pollRoutes);

// Home route redirect to /polls
app.get("/", async (req, res) => {
  const polls = await Poll.find().sort({ createdAt: -1 });
  res.render("home", { polls });
});


app.listen(PORT, () => {
  console.log(`Server started at the PORT ${PORT}`);
});
