const express = require("express");
const router = new express.Router();
const Spot = require("../models/Spot");
const requireAuth = require("../middlewares/requireAuth");
const requireAdmin = require("../middlewares/requireAdmin");

//Read
// router.get("/spots", (req, res) => {
//   Spot.find({})
//     .then(dbRes => {})
//     .catch(err => {
//       console.log("err");
//     });
// });

router.get("/teddy-spots/create", (req, res) => {
        Spot.find()
        .then((spotDB) => {
                var n = spotDB.length;
                var randomSpot = spotDB[Math.floor(Math.random() * n)];
                console.log(randomSpot);

                res.render("spots/teddy-createSpot.hbs", {
                        randomSpot,
                }); 
                
                
        }) 
        .catch((err) => {
                console.log(err);
        })

});

router.post("/teddy-spots/create", (req, res) => {
  Spot.create(req.body)
    .then(dbRes => {
      Spot.find({})
        .then(dbRes => {
          res.render("./", {
            spots: dbRes
            // css: ["spots.css],
          });
        })
        .catch(err => {
          console.log(err);
        });
    })
    .catch(err => {
      console.log(err);
    });
});

router.get("/teddy-spots/manage", (req, res) => {
  Spot.find()
    .then(dbRes => {
      var n = dbRes.length;
      var randomSpot = dbRes[Math.floor(Math.random() * n)];
      console.log(randomSpot);

      res.render("spots/teddy-manageSpot.hbs", {
        spots: dbRes,
        randomSpot,
      });
    })
    .catch(err => {
      console.log(err);
    });
});

// Delete
router.get("/teddy-spots/delete/:id", (req, res) => {
  Spot.findByIdAndDelete(req.params.id)
    .then(dbResult => {
      res.redirect("/spots/teddy-manage");
    })
    .catch(err => {
      console.log(err);
    });
});

//Edit
router.get("/teddy-spots/edit/:id", (req, res) => {
  Spot.findById(req.params.id)
    .then(dbResult => {
      res.render("spots/teddy-editSpot.hbs", {
        spot: dbResult,
        randomSpot: dbResult
      });
    })
    .catch(dbErr => {
      console.log(dbErr);
    });
});

router.post("/teddy-spots/edit/:id", (req, res) => {
  if (
    req.body.name === "" ||
    req.body.address === "" ||
    req.body.latitude === "" ||
    req.body.longitude === "" ||
    req.body.image === ""
  ) {
    console.log("capoue");
    res.redirect(`/teddy-spots/edit/${req.params.id}`);
  } else {
    Spot.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    })
      .then(dbResult => {
        console.log(dbResult);
        res.redirect("/spots/teddy-manage");
      })
      .catch(dbErr => {
        console.log(dbErr);
      });
  }
});

module.exports = router;
