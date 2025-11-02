const express = require("express");
const router = express.Router();

const {
    filmHomePage,
    filmPeople,
    filmPeopleAdd,
    filmPeopleAddPost,
    filmPosition,
    filmPositionAdd,
    filmPositionAddPost,
    estonianMovies,
    estonianMoviesAdd,
    estonianMoviesAddPost
} = require("../controllers/eestifilmControllers");

router.route("/").get(filmHomePage);

// Filmiga seotud inimesed
router.route("/filmiinimesed").get(filmPeople);
router.route("/filmiinimesed_add").get(filmPeopleAdd);
router.route("/filmiinimesed_add").post(filmPeopleAddPost);

// Ametid
router.route("/ametid").get(filmPosition);
router.route("/ametid/add").get(filmPositionAdd);
router.route("/ametid/add").post(filmPositionAddPost);

// Filmid
router.route("/filmid").get(estonianMovies);
router.route("/filmid_add").get(estonianMoviesAdd);
router.route("/filmid_add").post(estonianMoviesAddPost);

module.exports = router;