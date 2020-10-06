const express = require("express");
const router = new express.Router();
const Spot = require('../models/Spot')

router.get("/about", (req, res) => {
        Spot.find()
                .then((spotDB) => {
                        var n = spotDB.length;
                        var randomSpot = spotDB[Math.floor(Math.random() * n)];

                        res.render("about", {
                                randomSpot,
                        });


                })
                .catch((err) => {
                        console.log(err);
                })
});


module.exports = router;