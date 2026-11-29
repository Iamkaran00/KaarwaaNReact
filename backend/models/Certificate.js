
const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    CERTIFICATEID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },
    NAME: String,
    FATHER: String,
    BG: String,
    COLLEGE: String,
    EMAIL: String,
    CONTACT: String,
    GENDER: String,
    POSITION: String,
    SESSION: String,
    VERIFIEDBY: String,
    WORKINKWA: String,
    DOB: String,
    ADDRESS: String,
    verified: {
      type: Boolean,
      default: true
    },
    revoked: {
      type: Boolean,
      default: false
    },



EMAIL: String,
WORKINKWA: String,

IMAGE: {
  type: String,
  default: ""
},

CERTIFICATEIMAGE: {
  type: String,
  default: ""
},


  },
  {
    timestamps: true,
    collection: "certificates"
  }



);

module.exports = mongoose.model("Certificate", certificateSchema);
