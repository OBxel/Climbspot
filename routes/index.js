var express = require("express");
var router = new express.Router();
const Spot = require("../models/Spot");

router.get("/", (req, res) => {
  const inputQuery = req.query.search;
  Spot.find({
      name: {
        $regex: inputQuery || "default",
        $options: "im",
      },
    }).then((dbResult) => {
      Spot.find()
        .then(dbRandom => {
          const randomX = (array) => {

            let n = array.length;
            while (n !== 0) {
              let randomSpot = Math.floor(Math.random() * n);
              n -= 1;
              let tempValue = array[n];
              array[n] = array[randomSpot];
              array[randomSpot] = tempValue;
            }
            return array;
          };

          const randomXY = randomX(dbRandom).slice(0, 3);

          res.render("index", {
            spotresult: dbResult,
            title: "Express",
            scripts: ["manySpotsMap.js"],
            randomXY,
          });
        })

    })
    .catch((err) => {
      console.log(err)
    })
})

module.exports = router;