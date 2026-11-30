const router = require("express").Router();
const { AskFinora } = require("../Controllers/FinoraController");

router.post("/chat", AskFinora);

module.exports = router;
