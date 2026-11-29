
const express = require("express");
const router = express.Router();
const Certificate = require("../models/Certificate");

// Serial Number OR Email se certificate verify
router.get("/:identifier", async (req, res) => {
  try {
    const identifier = req.params.identifier.trim();

    const isSerial = identifier.toUpperCase();

    const certificate = await Certificate.findOne({
      $or: [
        { CERTIFICATEID: isSerial },
        { EMAIL: { $regex: `^${identifier.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" } }
      ]
    }).select(
  "CERTIFICATEID NAME FATHER BG COLLEGE EMAIL CONTACT GENDER POSITION SESSION VERIFIEDBY WORKINKWA DOB ADDRESS IMAGE CERTIFICATEIMAGE verified revoked"
);

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: "Certificate Not Found"
      });
    }

    if (certificate.revoked || certificate.verified !== true) {
      return res.status(403).json({
        success: false,
        message: "Certificate is Invalid or Revoked"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Certificate Verified Successfully",
      certificate
    });

  } catch (error) {
    console.error("Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

module.exports = router;
