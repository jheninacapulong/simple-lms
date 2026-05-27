const express = require("express");
const router = express.Router();

const controller = require("../controllers/learnerController");

router.get("/", controller.getLearners);

module.exports = router;