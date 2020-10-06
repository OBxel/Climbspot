const express = require("express");
const router = new express.Router();
const Spot = require("../models/Spot")

router.get("/useredit", (req, res) => {
  Spot.find()
    .then((spotDB) => {
      res.render("userEdit", {});
    })

    .catch(err => console.log(err))
});

module.exports = router;