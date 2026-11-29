
require("dotenv").config();

const mongoose = require("mongoose");
const Certificate = require("./models/Certificate");

async function checkCertificate() {
  try {
    // MongoDB connection
    await mongoose.connect(process.env.MONGODB_URI, {
  dbName: "karwaaN"
});

    console.log("\n========== DATABASE DETAILS ==========");
    console.log("MongoDB Connected Successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Collection:", Certificate.collection.name);

    // Get all certificates
    const allCertificates = await Certificate.find({})
      .select("CERTIFICATEID NAME COLLEGE POSITION SESSION VERIFIEDBY verified revoked")
      .lean();

    console.log("\n========== ALL CERTIFICATES ==========");
    console.log("Total Certificates:", allCertificates.length);
    console.log(JSON.stringify(allCertificates, null, 2));

    // Find target certificate
    const serialNumber = "KWA78911811A";

    const target = await Certificate.findOne({
      CERTIFICATEID: serialNumber
    })
      .select("CERTIFICATEID NAME COLLEGE POSITION SESSION VERIFIEDBY verified revoked")
      .lean();

    console.log("\n========== TARGET CERTIFICATE ==========");

    if (target) {
      console.log("Certificate Found Successfully!");
      console.log(JSON.stringify(target, null, 2));
    } else {
      console.log("Certificate Not Found!");
      console.log("Searching Serial Number:", serialNumber);
    }

  } catch (error) {
    console.error("\n========== ERROR ==========");
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nMongoDB Connection Closed.");
  }
}

checkCertificate();
