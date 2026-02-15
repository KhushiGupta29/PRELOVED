const DonationDrive = require("../models/donationDrive");

exports.list = async (req,res)=>{
  const drives = await DonationDrive.find({status:"upcoming"}).sort({driveDate:1});
  res.render("admin/partials/section-donations",{drives});
};

exports.create = async (req,res)=>{
  await DonationDrive.create(req.body.drive);
  res.redirect("/admin#donations-section");
};

exports.show = async (req,res)=>{
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/donation-show",{drive});
};

exports.editForm = async (req,res)=>{
  const drive = await DonationDrive.findById(req.params.id);
  res.render("admin/partials/edit_donation",{drive});
};

exports.update = async (req,res)=>{
  await DonationDrive.findByIdAndUpdate(req.params.id,req.body.drive);
  res.redirect("/admin#donations-section");
};

exports.delete = async (req,res)=>{
  await DonationDrive.findByIdAndDelete(req.params.id);
  res.redirect("/admin#donations-section");
};
