const express = require("express");
const router = express.Router();
const donation = require("../controllers/donationController");

router.get("/", donation.list);
router.post("/", donation.create);
router.get("/show/:id", donation.show);
router.get("/:id/edit", donation.editForm);
router.put("/:id", donation.update);
router.delete("/:id", donation.delete);

module.exports = router;
