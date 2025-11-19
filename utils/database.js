const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost/todo_db")
  .then(() => {
    console.log("Connected to Mongo Database");
  })
  .catch((err) => console.log(err));
