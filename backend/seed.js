
require("dotenv").config();

const mongoose = require("mongoose");
const Certificate = require("./models/Certificate");

const sampleCertificate = {
  CERTIFICATEID: "KWA-CERT-001",
  NAME: "ankit kumar gupta",
  FATHER: "Rajesh Sharma",
  BG: "B+",
  COLLEGE: "Jabalpur Engineering College",
  EMAIL: "rahul@example.com",
  CONTACT: "9999999999",
  GENDER: "Male",
  POSITION: "President",
  SESSION: "2025-2026",
  VERIFIEDBY: "KaarwaaN Admin",
  WORKINKWA: "4 year",
  DOB: "15-08-2004",
  ADDRESS: "Jabalpur, Madhya Pradesh",
  verified: true,
  revoked: false
};

async function insertCertificate() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "KaarwaaN"
    });

    console.log("MongoDB Connected");

    const result = await Certificate.findOneAndUpdate(
      { CERTIFICATEID: sampleCertificate.CERTIFICATEID },
      { $set: sampleCertificate },
      {
        upsert: true,
        new: true,
        runValidators: true
      }
    );

    console.log("Certificate saved successfully:");
    console.log(result);

  } catch (error) {
    console.error("Insert error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

insertCertificate();
