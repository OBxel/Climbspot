const express = require('express');
const router = new express.Router();
const Spot = require("../models/Spot");
const requireAuth = require("../middlewares/requireAuth");

router.get('/result/:id', (req, res, next) => {
    Spot.findById(req.params.id)
        .populate({
            path: "comments.username"
        })
        .then(searchresultdb => {
            res.render('result', {
                searchresultdb,
                scripts: ["oneSpotMap.js"]
            })
        })
})

router.get('/result/add-comment/:id', (req, res, next) => {
    Spot.findById(req.params.id)
        .then(searchresultdb_edit => {
            res.render('add-comment', {
                searchresultdb_edit,
                // scripts: ["oneSpotMap.js"]
            })
        })
})


router.post("/result/add-comment/:id", requireAuth, (req, res, next) => {

    const newComment = {
        username: req.session.currentUser._id,
        content: req.body.content
    }

    Spot
        .findByIdAndUpdate(req.params.id, {
            $push: {
                comments: newComment
            }
        })
        .then(() => {
            // req.flash("success", "artist successfully updated");
            res.redirect("/result/" + req.params.id)
        })

});

module.exports = router;