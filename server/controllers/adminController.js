const Listing = require("../models/listing.js");
const DonationDrive = require("../models/donationDrive.js");


exports.dashboard = async (req,res)=>{
  const allListings = await Listing.find({});
  const rentedListings = await Listing.find({status:"Rented"});
  const drives = await DonationDrive.find({status:"upcoming"}).sort({driveDate:1});


  res.render("admin/dashboard",{
    adminName:"Admin",
    allListings,
    rentedListings,
    drives,
   
    stats:{
      activeRentals:5,
      pendingKYC:2,
      totalRevenue:1500,
      pendingRefunds:1
    },

    recentRentals: [
      { id: 101, userName: "Rahul", itemName: "Blue Saree", status: "Active", date: "2026-01-28" },
      { id: 102, userName: "Aditi", itemName: "Red Gown", status: "Completed", date: "2026-01-27" },
    ],

    kycUsers: [
      { id: "U-450", name: "Rahul Kumar", adhaar: "XXXX-XXXX-1234", kycStatus: "Pending" },
      { id: "U-451", name: "Neha Sharma", adhaar: "XXXX-XXXX-5678", kycStatus: "Pending" },
    ],

    refunds: [
      { rentalId: "R-998", userName: "Sarah Smith", deposit: 50, fine: 0 },
      { rentalId: "R-999", userName: "Aman Verma", deposit: 100, fine: 20 },
    ],
  });
};



exports.newForm = (req,res)=>{
  res.render("admin/partials/modal-additem");
};

exports.login= (req,res)=>{
  res.render("admin/login");
};

exports.signup= (req,res)=>{
  res.render("admin/signup");
};
exports.forgotpassword= (req,res)=>{
  res.render("admin/forgot");
};


/* ======================
   SHOW ADD FORM
====================== */
exports.AddForm = (req, res) => {
  res.render("admin/addOutfit");
};


/* ======================
   ADD NEW OUTFIT
====================== */
exports.addOutfit = async (req, res) => {
  try {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/admin");
  } catch (err) {
    console.log(err);
    res.send("Error adding outfit");
  }
};


/* ======================
   DELETE OUTFIT
====================== */
exports.deleteOutfit = async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.redirect("/admin");
  } catch (err) {
    console.log(err);
    res.send("Error deleting outfit");
  }
};
