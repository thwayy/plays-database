const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));

const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));

//mongoose
const mongoose = require("mongoose");
const dbURI = "mongodb://localhost:27017/playdb";
mongoose
  .connect(dbURI)
  .then((result) => {
    console.log("Connected to LOCAL MongoDB");
    app.listen(3000);
  })
  .catch((error) => {
    console.log("Local connection error:", error);
  });

//routes
app.use('/', require('./routes/routes'));
