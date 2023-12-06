require("dotenv").config();
console.log("dotenv loaded successfully");

require("mongodb")
console.log("mongodb module loaded successfully");

require("./config/dbConnection");
console.log("dbConnection loaded successfully");

require("./models/User");
console.log("User model loaded successfully");

const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const hbs = require("hbs");
const session = require("express-session");
const MongoStore = require("connect-mongo")(session);
const mongoose = require("mongoose");
const app = express();

// view engine setup
console.log("Setting up view engine");
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

hbs.registerPartials(__dirname + "/views/partials");

console.log("Setting up static directory");
app.use(express.static(path.join(__dirname, "public")));

console.log("Setting up urlencoded middleware");
app.use(
  express.urlencoded({
    extended: false,
  })
);

console.log("Setting up json middleware");
app.use(express.json());
app.use(cookieParser());
//session

console.log("Setting up session middleware");
app.use(
  session({
    store: new MongoStore({
      mongooseConnection: mongoose.connection,
    }),
    secret: process.env.SESSION_SECRET,
    saveUninitialized: true,
    resave: true,
  })
);

// middleware custom

function checklogStatus(req, res, next) {
  res.locals.user = req.session.currentUser ? req.session.currentUser : null;
  res.locals.isLoggedIn = Boolean(req.session.currentUser);
  next();
}

console.log("Setting up custom middleware");
app.use(checklogStatus);

//Routes configuration
console.log("Setting up routes");
app.use(require("./routes"));
app.use("/", require("./routes/spots.api"));
const indexRouter = require("./routes/index");
// app.use("/", require("./routes/index"));
app.use("/auth", require("./routes/auth"));
app.use("/", indexRouter);
app.use("/", require("./routes/spots"));
app.use("/", require("./routes/result"));
app.use("/", require("./routes/about"));
app.use("/", require("./routes/blog"));
app.use("/", require("./routes/userEdit"));

console.log("Setting up locals");
app.locals.site_url = process.env.SITE_URL;
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler

console.log("Setting up 404 handler");
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;