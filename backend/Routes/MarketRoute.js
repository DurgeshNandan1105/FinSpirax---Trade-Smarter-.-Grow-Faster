const router = require("express").Router();
const { GetLiveQuotes, SearchStocks } = require("../Controllers/MarketController");

router.get("/quotes", GetLiveQuotes);
router.get("/search", SearchStocks);

module.exports = router;
