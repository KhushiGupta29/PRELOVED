const mongoose = require("mongoose");

const outfitSchema = new mongoose.Schema(
  {
    itemId: { type: Number, unique: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Ethnic", "Western", "Traditional", "Partywear", "Casual", "Other"],
      default: "Other",
    },

 
    rentPerDay: { type: Number, required: true },

    images: [{ type: String }], // array of image URLs
   

    status: {
      type: String,
      enum: ["Available", "Rented", "Maintenance", "Removed"],
      default: "Available",
    },

    totalRentCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", outfitSchema);



// const mongoose = require("mongoose");
// // const Schema = mongoose.Schema;
// // const users = await User.find().limit(2);
// // const stores = await Store.find().limit(1);

// // const user1 = users[0]._id;
// // const user2 = users[1]._id;
// // const store1 = stores[0]._id;
// /* ===========================
//    RENT HISTORY SUB-SCHEMA
// =========================== */
// // const rentHistorySchema = new Schema(
// //   {
// //     rentedBy: {
// //       type: mongoose.Schema.Types.ObjectId,
// //       ref: "User",
// //       required: true
// //     },

// //     rentedFrom: {
// //       type: Date,
// //       required: true
// //     },

// //     rentedTill: {
// //       type: Date,
// //       required: true
// //     },

// //     totalRent: {
// //       type: Number
// //     },

// //     securityPaid: {
// //       type: Number
// //     },

// //     status: {
// //       type: String,
// //       enum: ["completed", "cancelled"],
// //       default: "completed"
// //     }
// //   },
// //   { _id: false }
// // );

// /* ===========================
//    MAIN OUTFIT / LISTING SCHEMA
// =========================== */
// const outfitSchema = new mongoose.Schema (
//   {
//     /* PRIMARY KEY */
//     itemId: {
//       type: String,
//       unique: true,
//       required: true
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     category: {
//       type: String,
//       // enum: ["Ethnic", "Western", "Traditional", "Partywear", "Casual", "Other"],
      
//     },

//     size: {
//       type: String,
//       enum: ["XS", "S", "M", "L", "XL", "XXL", "Free Size"]
//     },

//     occasion_type: {
//       type: String,
//       enum: ["Wedding", "Party", "Festival", "Casual", "Formal", "Traditional"]
//     },

//     /* OWNER DETAILS */
//     owner_type: {
//       type: String,
//       enum: ["user", "store"],

//     },

//     owner_id: {
//       type: mongoose.Schema.Types.ObjectId,
//       refPath: "owner_type",
 
//     },

//     store_id: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Store",
//       default: null
//     },

//     /* RENT DETAILS */
//     rentPerDay: {
//       type: Number,
    
//     },

//     security_amt: {
//       type: Number,
//       default: 0
//     },

//     status: {
//       type: String,
//       enum: ["Available", "Rented", "Under Maintenance"],
//       default: "Available"
//     },

//     /* CURRENT RENT INFO */
//     rented_by: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       default: null
//     },

//     rented_from: {
//       type: Date,
//       default: null
//     },

//     rented_till: {
//       type: Date,
//       default: null
//     },

//     /* MEDIA */
//     images: [
//       {
//         type: String
//       }
//     ],

//     /* ANALYTICS */
//     times_rented_out: {
//       type: Number,
//       default: 0
//     },

//     /* RENT HISTORY */
//     // rent_history: [rentHistorySchema]
//   },
//   {
//     timestamps: {
//       createdAt: "created_date",
//       updatedAt: "updated_date"
//     }
//   }
// );

// module.exports = mongoose.model("Listing", outfitSchema);
