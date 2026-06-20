"use server";

import nodemailer from "nodemailer";
import { Resend } from "resend";

interface EmailParams {
  name: string;
  email: string;
  phone: string;
  residence: string;
  message?: string;
}

export async function sendLeadEmail(params: EmailParams) {
  const { name, email, phone, residence, message } = params;
  const recipient = "j4innovate.user2@gmail.com";

  const resendApiKey = process.env.RESEND_API_KEY;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  // Render HTML content
  const htmlContent = `
    <div style="font-family: 'Inter', sans-serif; background-color: #0B0F14; color: #FFFFFF; padding: 40px; max-width: 600px; margin: 0 auto; border: 1px solid #C8A96B;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h2 style="font-family: 'Playfair Display', serif; color: #C8A96B; font-weight: 300; letter-spacing: 0.15em; margin: 0; text-transform: uppercase;">AVANTÉ RESIDENCES</h2>
        <p style="color: #B8BDC7; font-size: 10px; text-transform: uppercase; letter-spacing: 0.25em; margin-top: 5px;">New Private Tour Booking Request</p>
      </div>
      
      <div style="border-top: 1px solid rgba(200, 169, 107, 0.2); border-bottom: 1px solid rgba(200, 169, 107, 0.2); padding: 25px 0; margin-bottom: 30px;">
        <h3 style="color: #C8A96B; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0; margin-bottom: 20px;">Lead Details</h3>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #B8BDC7; width: 150px; text-transform: uppercase; letter-spacing: 0.1em;">Full Name:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF; font-weight: bold;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #B8BDC7; text-transform: uppercase; letter-spacing: 0.1em;">Email Address:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF;"><a href="mailto:${email}" style="color: #C8A96B; text-decoration: none;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #B8BDC7; text-transform: uppercase; letter-spacing: 0.1em;">Phone Number:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #FFFFFF;"><a href="tel:${phone}" style="color: #C8A96B; text-decoration: none;">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-size: 12px; color: #B8BDC7; text-transform: uppercase; letter-spacing: 0.1em;">Preferred Flat:</td>
            <td style="padding: 8px 0; font-size: 14px; color: #C8A96B; font-weight: bold;">${residence}</td>
          </tr>
        </table>
      </div>

      ${message ? `
        <div style="background-color: rgba(255, 255, 255, 0.02); border-left: 2px solid #C8A96B; padding: 15px 20px; margin-bottom: 30px;">
          <h4 style="color: #C8A96B; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0; margin-bottom: 8px;">Special Requests / Message</h4>
          <p style="color: #B8BDC7; font-size: 13px; line-height: 1.5; margin: 0; font-style: italic;">"${message}"</p>
        </div>
      ` : ""}
      
      <div style="text-align: center; color: #B8BDC7; font-size: 11px; margin-top: 20px;">
        <p style="margin: 0;">This request was submitted from the AVANTÉ Residences landing page.</p>
        <p style="margin: 5px 0 0 0; color: #B8BDC7; font-size: 9px; opacity: 0.6;">Received on ${new Date().toLocaleString()}</p>
      </div>
    </div>
  `;

  // --- Option A: Use Resend if API Key is set ---
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: "AVANTÉ Residences <onboarding@resend.dev>",
        to: recipient,
        subject: `🗝️ New Private Tour Request - ${residence} - ${name}`,
        html: htmlContent,
      });
      return {
        success: true,
        emailSent: true,
        message: "Lead email sent successfully using Resend."
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error("❌ Failed to send lead email via Resend:", error);
      return {
        success: true,
        emailSent: false,
        message: `Lead captured (Resend delivery failed: ${errorMessage})`
      };
    }
  }

  // --- Option B: Use Nodemailer SMTP if configured ---
  if (smtpUser && smtpPass) {
    try {
      const host = process.env.SMTP_HOST || "smtp.gmail.com";
      const port = parseInt(process.env.SMTP_PORT || "587", 10);
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"AVANTÉ Residences" <${smtpUser}>`,
        to: recipient,
        subject: `🗝️ New Private Tour Request - ${residence} - ${name}`,
        text: `New Private Tour Request:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nResidence: ${residence}\nMessage: ${message || "None"}\n\nSubmitted on ${new Date().toLocaleString()}`,
        html: htmlContent,
      });

      return {
        success: true,
        emailSent: true,
        message: "Lead email sent successfully via SMTP."
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error("❌ Failed to send lead email via SMTP:", error);
      return {
        success: true,
        emailSent: false,
        message: `Lead captured (SMTP delivery failed: ${errorMessage})`
      };
    }
  }

  // --- Option C: Fallback Logging (No credentials configured) ---
  console.warn("⚠️ Neither RESEND_API_KEY nor SMTP credentials are set in environment variables.");
  console.log("📨 Lead Details received:");
  console.log(`- Name: ${name}`);
  console.log(`- Email: ${email}`);
  console.log(`- Phone: ${phone}`);
  console.log(`- Residence: ${residence}`);
  console.log(`- Message: ${message || "None"}`);

  return {
    success: true,
    emailSent: false,
    message: "Lead captured successfully (Logged to server console. Configure RESEND_API_KEY or SMTP in .env.local to send real email)."
  };
}
