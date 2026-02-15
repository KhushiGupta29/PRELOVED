const express = require("express");
const router = express.Router();
const listing = require("../controllers/listingController");

router.post("/", listing.create);
router.get("/:id", listing.show);
router.get("/:id/edit", listing.editForm);
router.put("/:id", listing.update);
router.delete("/:id", listing.delete);

module.exports = router;
