const express = require("express");

const createCard = require("../controller/createCardcontroller");
const getCards = require("../controller/getCardcontroller");
const updateCard = require("../controller/updateCardcontroller");
const deleteCard = require("../controller/deleteCardcontroller");

const router = express.Router();

router.post("/", createCard);
router.get("/", getCards);
router.put("/:id", updateCard);
router.delete("/:id", deleteCard);

module.exports = router;
