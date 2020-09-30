const express = require("express");
const router = new express.Router();

const bcrypt = require("bcrypt");
const User = require("../models/User");

router.get("/signin", (req, res) => {
  res.render("auth/signin");
});

router.post("/signin", (req, res) => {
  const { email, password } = req.body;
  User.findOne({
    email: email,
  })
    .then((findUser) => {
      if (!findUser) {
        return res.status(400).json({ message: "invalid email !" });
      }

      if (bcrypt.compareSync(password, findUser.password)) {
        req.session.currentUser = findUser;
        console.log(`${req.session.currentUser.username} is connected`);
        res.redirect("/");
      } else {
        console.log("Error, invalid credentials!");
        res.redirect("auth/signin");
      }
    })
    .catch((dbErr) => {
      console.log(dbErr);
    });
});

router.get("/signup", (req, res) => {
  res.render("auth/signup");
});

router.post("/signup", (req, res) => {
  const { username, email, password, role } = req.body;

  User.findOne({ username })
    .then((found) => {
      if (found) {
        return res.status(400).json({ message: "Username already taken" });
      }
      console.log("username valid");

      User.findOne({ email })
        .then((found) => {
          if (found) {
            return res.status(400).json({ message: "email already taken" });
          }
          console.log("email valid");

          const salt = 10;
          const hashPass = bcrypt.hashSync(password, salt);

          const newUser = {
            username,
            email,
            password: hashPass,
            role,
          };

          User.create(newUser)
            .then(() => {
              console.log("account correctly created");
              res.redirect("/");
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch((err) => console.log(err));
    })

    .catch((err) => {
      console.log(err);
    });
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
