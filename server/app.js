
const PORT = 3000;
const express = require("express");
const mongoose = require("mongoose");
const Listing= require("./models/listing.js")
const DonationDrive = require("./models/donationDrive.js");
const Users = require("./models/user.js");

const path =require("path");
// const ejsMate=require("ejs-mate") 

const app = express();
const methodOverride = require("method-override");
const MONGO_URL="mongodb://127.0.0.1:27017/preloved";
// MongoDB connection

main()
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

  async function main(){
    await mongoose.connect(MONGO_URL);
  }
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
// app.engine('ejs',ejsMate);


// Route: Admin Dashboard
app.get("/admin", async (req, res) => {
  const allListings = await Listing.find({});
  const rentedListings = await Listing.find({ status: "Rented" });
  const drives = await DonationDrive.find({ status: "upcoming" }).sort({ driveDate: 1 });
  const users = await Users.find({});

  res.render("admin/dashboard", {
    adminName: "Admin",
    allListings, // ✅ send listings here
    rentedListings,
drives,
users,

    stats: {
      activeRentals: 5,
      pendingKYC: 2,
      totalRevenue: 1500,
      pendingRefunds: 1,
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
});


// Default route
app.get("/", (req, res) => {
  res.redirect("/admin");
});


//CREATING NEW ROUTES

app.get("/admin/new", (req, res) => {
  res.render("admin/partials/modal-additem.ejs");
});


app.post("/admin/outfits", async (req, res) => {
  try {
    let listingData = req.body.listing;

    // convert images string into array
    if (listingData.images) {
      listingData.images = [listingData.images]; // single image
    }

    const newOutfit = new Listing(listingData);
    await newOutfit.save();

    res.redirect("/admin#inventory-section");
  } catch (err) {
    console.log(err);
    res.send("Error adding outfit");
  }
});


//SHOW ROUTE
app.get("/listings/:id", async(req,res)=>{
  let {id}= req.params;
  const listing= await Listing.findById(id);
  res.render("admin/partials/outfit.ejs",{listing});
});

//EDIT ROUTE
app.get("/listings/:id/edit", async(req, res)=>{
  let {id}= req.params;
  const listing= await Listing.findById(id);
  res.render("admin/partials/edit_outfit.ejs",{listing});
});

//update route
// app.put("/listings/:id", async(req, res)=>{
//   let {id}= req.params;
//   await Listing.findByIdAndUpdate(id, req.body, { new: true });
//   res.redirect(`/listings/${id}`);
// })

// update route
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;

  let updatedData = req.body.listing;   // ✅ take only listing object

  // ✅ convert images string into array
  if (updatedData.images) {
    updatedData.images = updatedData.images
      .split(",")
      .map((url) => url.trim())
      .filter((url) => url.length > 0);
  }

  await Listing.findByIdAndUpdate(id, updatedData, { new: true });

  res.redirect(`/listings/${id}`);
});

//DELETE ROUTE
app.delete("/listings/:id", async(req, res)=>{
  let {id}= req.params;
  const deletedListing= await Listing.findByIdAndDelete(id);
console.log(deletedListing);

  res.redirect("/admin");
})




//DONATION DRIVES
//LIST ALL DONATION DRIVES
app.get("/admin/donations", async (req, res) => {
  const drives = await DonationDrive.find({ status: "upcoming" }).sort({ driveDate: 1 });

  res.render("admin/partials/section-donations", { drives });
});


//ADD NEW DRIVE
app.post("/admin/donations", async (req, res) => {
  await DonationDrive.create(req.body.drive);
  res.redirect("/admin#donations-section");
});
//view drive
app.get("/admin/donations/show/:id", async (req, res) => {
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/donation-show", { drive });
});
//edit 
app.get("/admin/donations/:id/edit", async (req, res) => {
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/edit_donation", { drive });
});

//UPDATE DRIVE
app.put("/admin/donations/:id", async (req, res) => {
  await DonationDrive.findByIdAndUpdate(req.params.id, req.body.drive);
  res.redirect("/admin#donations-section");
});

//DELETE DRIVE
app.delete("/admin/donations/:id", async (req, res) => {
  await DonationDrive.findByIdAndDelete(req.params.id);
  res.redirect("/admin#donations-section");
});

//all users
app.get("/admin/users", async (req, res) => {
  const users = await Users.find();

  res.render("admin/partials/section-users", { users });
});

// Server start
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}/admin`);
});
