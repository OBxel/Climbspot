const express = require("express");
const router = new express.Router();
const Spot = require("../models/Spot");
const requireAuth = require("../middlewares/requireAuth");
const requireAdmin = require("../middlewares/requireAdmin");

router.get("/spots/create", requireAdmin, (req, res) => {
  Spot.find()
    .then((spotDB) => {
      var n = spotDB.length;
      var randomSpot = spotDB[Math.floor(Math.random() * n)];

      res.render("spots/createSpot.hbs", {
        randomSpot,
      });


    })
    .catch((err) => {
      console.log(err);
    })

});

router.post("/spots/create", requireAdmin, (req, res) => {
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

router.get("/spots/manage", requireAdmin, (req, res) => {
  Spot.find()
    .then(dbRes => {
      var n = dbRes.length;
      var randomSpot = dbRes[Math.floor(Math.random() * n)];

      res.render("spots/manageSpot.hbs", {
        spots: dbRes,
        randomSpot,
      });
    })
    .catch(err => {
      console.log(err);
    });
});

// Delete
router.post("/spots/delete/:id", requireAdmin, (req, res) => {
  Spot.findByIdAndDelete(req.params.id)
    .then(dbResult => {
      res.redirect("/spots/manage");
    })
    .catch(err => {
      console.log(err);
    });
});

//Edit
router.get("/spots/edit/:id", requireAdmin, (req, res) => {
  Spot.findById(req.params.id)
    .then(dbResult => {
      res.render("spots/editSpot.hbs", {
        spot: dbResult,
        randomSpot: dbResult
      });
    })
    .catch(dbErr => {
      console.log(dbErr);
    });
});

router.post("/spots/edit/:id", requireAdmin, (req, res) => {
  if (
    req.body.name === "" ||
    req.body.address === "" ||
    req.body.latitude === "" ||
    req.body.longitude === "" ||
    req.body.image === ""
  ) {
    res.redirect(`/spots/edit/${req.params.id}`);
  } else {
    Spot.findByIdAndUpdate(req.params.id, req.body, {
        new: true
      })
      .then(dbResult => {
        res.redirect("/spots/manage");
      })
      .catch(dbErr => {
        console.log(dbErr);
      });
  }
});

module.exports = router;