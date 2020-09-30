const express = require("express");
const router = new express.Router();
const Spot = require("../models/Spot");
const Blog = require("../models/Blog");

router.get("/teddy-blog", (req, res) => {
  Blog.find()
    .then((articleDB) => {
      Spot.find()
        .then((spotDB) => {
          var n = spotDB.length;
          var randomSpot = spotDB[Math.floor(Math.random() * n)];
          console.log(randomSpot);

          res.render("teddy-blog", {
            articles: articleDB,
            randomSpot,
          });
        })

        .catch((err) => console.log(err));
    })

    .catch((err) => console.log(err));
});

router.get("/teddy-blog/:id", (req, res) => {
  Blog.findById(req.params.id)
    .then((resultDB) => {
      res.status(200).json(resultDB);
    })

    .catch((err) => res.status(500).json(err));
});

module.exports = router;
