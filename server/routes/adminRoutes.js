const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");

router.get("/", admin.dashboard);
router.get("/new", admin.newForm);




router.get("/outfits/new", admin.AddForm);

router.post("/outfits", admin.addOutfit);

router.delete("/outfits/:id", admin.deleteOutfit);

router.get("/login",admin.login);

// router.post("/login",admin.login);

router.get("/forgot-password",admin.forgotpassword);

router.get("/signup",admin.signup);

// router.get("/reset-password/:token",(req,res)=>{
//     res.render("admin/reset-password");
// });


module.exports = router;


