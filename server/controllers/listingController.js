const Listing = require("../models/listing");

exports.create = async (req,res)=>{
  let data = req.body.listing;
  if(data.images) data.images=[data.images];

  const newItem = new Listing(data);
  await newItem.save();
  res.redirect("/admin#inventory-section");
};

exports.show = async (req,res)=>{
  const listing = await Listing.findById(req.params.id);
  res.render("admin/partials/outfit",{listing});
};

exports.editForm = async (req,res)=>{
  const listing = await Listing.findById(req.params.id);
  res.render("admin/partials/edit_outfit",{listing});
};

exports.update = async (req,res)=>{
  let data=req.body.listing;

  if(data.images){
    data.images=data.images.split(",").map(i=>i.trim());
  }

  await Listing.findByIdAndUpdate(req.params.id,data);
  res.redirect(`/listings/${req.params.id}`);
};

exports.delete = async (req,res)=>{
  await Listing.findByIdAndDelete(req.params.id);
  res.redirect("/admin");
};
