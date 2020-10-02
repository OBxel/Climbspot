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
      console.log(dbResult)
      Spot.find()
        .then(dbRandom => {
          console.log(dbRandom)
          var n = dbRandom.length;
          var randomSpot = dbRandom[Math.floor(Math.random() * n)];
          res.render("index", {
            spotresult: dbResult,
            title: "Express",
            scripts: ["manySpotsMap.js"],
            randomSpot,
          });
        })

    })
    .catch((err) => {
      console.log(err)
    })
});

// router.get("/", (req, res) => {
//   const inputQuery = req.query.search;
//   Spot.find({
//       name: {
//         $regex: inputQuery || "default",
//         $options: "im",
//       },
//     }).then((dbResult) => {
//       console.log(dbResult);
//       res.render("index", {
//         spotresult: dbResult,
//         title: "Express",
//         scripts: ["manySpotsMap.js"],
//       });
//     })
//     .catch((err) => {
//       console.log(err)
//     })
// });

// router.get("/", (req, res) => {
//   Spot.find().then((dbResult) => {
//     console.log(dbResult);
//     var n = dbResult.length;
//     var randomSpot = dbResult[Math.floor(Math.random() * n)];
//     res.render("index", {
//       randomSpot,
//     });
//   }).catch((err) => {
//     console.log(err);
//   })
// });

module.exports = router;