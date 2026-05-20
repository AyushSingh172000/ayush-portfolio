const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');

// Configure Nodemailer transporter using SMTP settings
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '587', 10),
    secure: process.env.EMAIL_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Simple validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide name, email, and message.' 
      });
    }

    // Try to save to MongoDB database if available
    let savedContact = null;
    let dbSaved = false;
    try {
      // Check if mongoose is connected
      const ContactModel = require('../models/Contact');
      savedContact = new ContactModel({ name, email, message });
      await savedContact.save();
      dbSaved = true;
    } catch (dbError) {
      console.warn('Database save failed or bypassed:', dbError.message);
      // We will still proceed to send the email even if DB save fails, to keep it resilient
    }

    // Configure and send email notification
    let emailSent = false;
    let emailErrorMsg = '';

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = createTransporter();
        
        const mailOptions = {
          from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_RECEIVER || process.env.EMAIL_USER || 'ayushsingh17102000@gmail.com',
          replyTo: email,
          subject: `💼 Portfolio Connection from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #fcfcfc;">
              <h2 style="color: #0077ff; border-bottom: 2px solid #00f0ff; padding-bottom: 10px; margin-top: 0;">New Portfolio Message</h2>
              <p>You have received a new message from your portfolio contact form:</p>
              
              <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                <tr>
                  <td style="padding: 8px; font-weight: bold; width: 100px; border-bottom: 1px solid #eee;">Name:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;">Email:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #eee; vertical-align: top;">Message:</td>
                  <td style="padding: 8px; border-bottom: 1px solid #eee; white-space: pre-wrap;">${message}</td>
                </tr>
              </table>
              
              <p style="font-size: 11px; color: #888; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px; text-align: center;">
                Sent from Ayush Kumar Singh's Portfolio System.
              </p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (mailErr) {
        console.error('Nodemailer send failed:', mailErr);
        emailErrorMsg = mailErr.message;
      }
    } else {
      console.warn('SMTP credentials missing. Email sending skipped.');
      emailErrorMsg = 'SMTP credentials not configured in environment variables.';
    }

    // Formulate response
    if (dbSaved || emailSent) {
      return res.status(200).json({
        success: true,
        message: 'Your message has been processed successfully!',
        details: {
          databaseSaved: dbSaved,
          emailSent: emailSent,
          emailError: emailSent ? null : emailErrorMsg
        }
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Could not process submission: ' + emailErrorMsg
      });
    }

  } catch (error) {
    console.error('Contact submission overall handler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error handling contact request.'
    });
  }
};
