const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
const PDFDocument = require("pdfkit");

// POST /certificate
router.post("/", async (req, res) => {
  const { userName, userEmail, quizName, score, userId } = req.body;

  if (!userEmail) {
    return res.status(400).json({ message: "User email required" });
  }

  try {
    const doc = new PDFDocument({ size: "A4", margin: 50 });
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", async () => {
      const pdfData = Buffer.concat(buffers);

      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: {
            user: "farhanqureshi1888@gmail.com",
            pass: "konp jzir wnqr adqa", // Gmail app password
          },
        });

        await transporter.sendMail({
          from: '"Quizmify" <farhanqureshi1888@gmail.com>',
          to: userEmail,
          subject: `Certificate for ${quizName}`,
          text: `Hi ${userName}, congratulations on completing the ${quizName} quiz!`,
          attachments: [
            {
              filename: `${quizName}-Certificate.pdf`,
              content: pdfData,
            },
          ],
        });

        res.status(200).json({ message: "Certificate sent successfully!" });
      } catch (err) {
        console.error("Email error:", err);
        res.status(500).json({ message: "Failed to send email", error: err.message });
      }
    });

    // ----------------- PDF DESIGN -----------------
    // Title
    doc
      .fontSize(36)
      .fillColor("#2c3e50")
      .font("Helvetica-Bold")
      .text("Certificate of Achievement", { align: "center" });

    doc.moveDown(2);

    // Subtitle
    doc
      .fontSize(16)
      .fillColor("black")
      .font("Helvetica-Oblique")
      .text("This is proudly presented to", { align: "center" });

    doc.moveDown(1.5);

    // User Name
    doc
      .font("Helvetica-Bold")
      .fontSize(28)
      .fillColor("#e74c3c")
      .text(userName || "Unnamed User", { align: "center" });

    doc.moveDown(2);

    // Quiz Info
    doc
      .font("Helvetica")
      .fontSize(16)
      .fillColor("black")
      .text(`For successfully clearing:`, { align: "center" })
      .moveDown(1);

    doc
      .font("Helvetica-Bold")
      .fontSize(22)
      .fillColor("#2980b9")
      .text(`${quizName} (Intermediate)`, { align: "center" });

    doc.moveDown(2);

    // Score
    doc
      .font("Helvetica")
      .fontSize(16)
      .fillColor("green")
      .text(`Score Achieved: ${score}`, { align: "center" });

    doc.moveDown(1.5);

    // Pass/Fail
    const status = score >= 5 ? "PASSED" : "FAILED";
    doc
      .font("Helvetica-Bold")
      .fontSize(20)
      .fillColor(score >= 5 ? "green" : "red")
      .text(status, { align: "center" });

    doc.moveDown(2);

    // Credential ID
    doc
      .font("Helvetica")
      .fontSize(12)
      .fillColor("gray")
      .text(`Credential ID: ${userId || "N/A"}`, { align: "center" });

    doc.moveDown(6);

    // Footer
    doc
      .font("Helvetica-Oblique")
      .fontSize(12)
      .fillColor("gray")
      .text("© Quizmify - Making Learning Fun", 0, 750, { align: "center" });

    // End PDF
    doc.end();
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ message: "Error generating certificate", error: err.message });
  }
});

module.exports = router;
