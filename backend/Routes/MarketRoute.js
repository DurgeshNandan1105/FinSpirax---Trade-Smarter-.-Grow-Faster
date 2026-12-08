const router = require("express").Router();
const { GetLiveQuotes } = require("../Controllers/MarketController");

router.get("/quotes", GetLiveQuotes);

module.exports = router;
