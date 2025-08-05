// const mongoose = require("mongoose");

// const MessageSchema = new mongoose.Schema({
//   role: {
//     type: String,
//     enum: ["user", "assistant"],
//     required: true,
//   },
//   content: {
//     type: String,
//     required: true,
//   },
//   timestamp: {
//     type: Date,
//     default: Date.now,
//   },
// });

// const ThreadSchema = new mongoose.Schema({
//   threadId: {
//     type: String,
//     required: true,
//     unique: true,
//   },
//   title: {
//     type: String,
//     default: "New Chat",
//   },
//   messages: [MessageSchema],
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
//   updatedAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// module.exports = mongoose.model("Thread", ThreadSchema);
const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false } // prevents Mongoose from creating automatic _id for each message
);

const ThreadSchema = new mongoose.Schema(
  {
    threadId: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      default: "New Chat",
    },
    messages: {
      type: [MessageSchema],
      default: [],
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// Optional: Update updatedAt on message push
ThreadSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Thread", ThreadSchema);
