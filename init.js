const mongoose = require("mongoose");
const Chat = require("./models/chats.js");

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "rohit",
    to: "karsh",
    msg: "Hello",
    created_at: new Date(),
  },
  {
    from: "aman",
    to: "keshav",
    msg: "Heyy",
    created_at: new Date(),
  },
  {
    from: "samar",
    to: "arsh",
    msg: "ky haal hai",
    created_at: new Date(),
  },
  {
    from: "rehan",
    to: "sanobar",
    msg: "aur btao ky ho rha hai",
    created_at: new Date(),
  },
  {
    from: "atif",
    to: "kashif",
    msg: "kaisa chal rha hai intezaam",
    created_at: new Date(),
  },
  {
    from: "tarqueem",
    to: "sharique",
    msg: "kya haal hai",
    created_at: new Date(),
  },
  {
    from: "rohit",
    to: "karsh",
    msg: "Hello",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats
)
