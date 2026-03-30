// import nodemailer from 'nodemailer'

const sendEmail = async (options) => {
  // NOTE: To use real emails, install nodemailer and add GMAIL_USER/GMAIL_PASS to your .env
  console.log(`[ShopSphere] Sending Email to ${options.email}...`)
  console.log(`[ShopSphere] Subject: ${options.subject}`)
  console.log(`[ShopSphere] Content: ${options.message}`)

  /*
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  const mailOptions = {
    from: 'ShopSphere Support <support@shopsphere.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
  }

  await transporter.sendMail(mailOptions)
  */
}

export default sendEmail
