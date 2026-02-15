const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/", userController.home);
router.get("/about", userController.about);
router.get("/contact_us", userController.contact);
router.get("/collections", userController.collections);
router.get("/login", userController.login);
router.get("/faq", userController.faq);
router.get("/signup", userController.signup);
router.get("/forgot", userController.forgot);
router.get("/how_it_works", userController.howItWorks);
router.get("/user", userController.dashboard);
router.get("/cart", userController.cart);
router.get("/lahenga", userController.lahenga);
router.get("/lahenga1", userController.lahenga1);

module.exports = router;
