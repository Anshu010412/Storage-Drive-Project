const mongoose = require("mongoose");

function connectToDB() {
  mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connect To Database");
  }
  )
  .catch((err) => {
    console.log("Database connection error:", err);
  });
}

module.exports = connectToDB;
