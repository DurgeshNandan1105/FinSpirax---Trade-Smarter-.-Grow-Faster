const nodemailer = require("nodemailer");


const sendEmail = async ({ to, subject, otp }) => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  
  if (!emailUser || !emailPass) {
    console.log("\n=======================================================");
    console.log(`[FinSpirax Email OTP System - DEV MODE]`);
    console.log(`Recipient: ${to}`);
    console.log(`Subject  : ${subject}`);
    console.log(`Your OTP Code: [ ${otp} ]`);
    console.log(`(Valid for 5 minutes)`);
    console.log("To send real emails, set EMAIL_USER & EMAIL_PASS in backend/.env");
    console.log("=======================================================\n");
    return { success: true, devMode: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const mailOptions = {
      from: `"FinSpirax Security" <${emailUser}>`,
      to,
      subject: subject || "Your FinSpirax Verification Code",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 500px; margin: 0 auto; padding: 25px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #00d2ff; margin: 0; font-size: 24px;">FinSpirax</h2>
            <p style="color: #666; font-size: 13px; margin-top: 4px;">Think Bigger. Grow Faster.</p>
          </div>
          <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 20px 0;" />
          <h3 style="color: #333333; margin-top: 0;">Email Verification</h3>
          <p style="color: #555555; font-size: 14px; line-height: 1.5;">
            Thank you for choosing FinSpirax. Use the following 6-digit One-Time Password (OTP) to complete your account registration:
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <span style="display: inline-block; font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #00d2ff; background: #f0fbff; padding: 12px 24px; border-radius: 6px; border: 1px dashed #00d2ff;">
              ${otp}
            </span>
          </div>
          <p style="color: #888888; font-size: 12px; line-height: 1.4;">
            This verification code is valid for <strong>5 minutes</strong>. If you did not request this registration, please disregard this email.
          </p>
          <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 20px 0;" />
          <p style="color: #aaaaaa; font-size: 11px; text-align: center; margin-bottom: 0;">
            © ${new Date().getFullYear()} FinSpirax Financial Technologies. All rights reserved.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, devMode: false };
  } catch (error) {
    console.error("Nodemailer Error:", error);
    console.log(`[FinSpirax Fallback OTP for ${to}]: ${otp}`);
    return { success: false, error: error.message, devMode: true };
  }
};

module.exports = sendEmail;
