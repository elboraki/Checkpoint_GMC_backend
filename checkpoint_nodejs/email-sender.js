// Task 5: Send an email using nodemailer
// Reference: https://www.w3schools.com/nodejs/nodejs_email.asp
//
// NOTE: Replace the placeholders below with your own credentials before running.
// For Gmail, you must generate an "App Password" from your Google Account
// security settings (regular passwords won't work).
// PS: Do NOT commit your real credentials to GitHub!

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_EMAIL@gmail.com",     // <-- put your email here
    pass: "YOUR_APP_PASSWORD",        // <-- put your app password here
  },
});

const mailOptions = {
  from: "YOUR_EMAIL@gmail.com",       // <-- sender address
  to: "YOUR_EMAIL@gmail.com",         // <-- recipient (sending to yourself)
  subject: "Hello from Node.js!",
  text: "This is a test email sent from a Node.js application using nodemailer.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error sending email:", error);
  } else {
    console.log("Email sent successfully: " + info.response);
  }
});
