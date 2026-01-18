import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  // 1. Create the Transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail', // or use 'host' and 'port' for other providers
    auth: {
      user: process.env.EMAIL_USER, // Your email address
      pass: process.env.EMAIL_PASS  // Your App Password
    }
  });

  // 2. Define Email Options
  const mailOptions = {
    from: `"Quick Reset App" <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.message // HTML body
  };

  // 3. Send Email
  await transporter.sendMail(mailOptions);
};

export default sendEmail;