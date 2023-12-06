const express = require("express");
const router = new express.Router();
const Spot = require('../models/Spot')

router.get("/about", (req, res) => {
    console.log("About route requested");
    Spot.find()
        .then((spotDB) => {
            console.log("Spots retrieved from the database");
            var n = spotDB.length;
            var randomSpot = spotDB[Math.floor(Math.random() * n)];

            res.render("about", {
                randomSpot,
            });
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send("Internal Server Error");
        });
});


module.exports = router;