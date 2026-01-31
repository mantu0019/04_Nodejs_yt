const express = require("express");
const app = express();
// app.use(express.json())
app.use(function (req, res, next) {
  console.log("middleware is running");
  next();
});

app.get("/", (req, res) => {
  res.send("this is my first aa routes server");
});

app.get("/note", (req, res, next) => {
  return next(new Error("Something went wrong"));
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

module.exports = app;
