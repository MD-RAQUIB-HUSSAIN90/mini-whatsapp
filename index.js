const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const Chat = require("./models/chats");
const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/whatsapp")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// middleware
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("This is a home page");
});

// Index Route
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  // console.log(chats);
  res.render("index.ejs", { chats });
});

// New Route
app.get("/chats/new", (req, res) => {
  res.render("newChat.ejs");
});

// Create Route
app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });
  newChat
    .save()
    .then((res) => {
      console.log("chat was saved");
    })
    .catch((err) => {
      console.log("Somehing was wrong..?");
    });
  res.redirect("/chats");
});

// Edit Route

app.get("/chats/:id/edit", async(req, res) => {
const {id}=req.params;
const chat= await Chat.findById(id);
res.render("edit.ejs",{chat});
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
