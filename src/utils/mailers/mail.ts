import nodemailer from "nodemailer"
import SMTPConnection from "nodemailer/lib/smtp-connection";
import path from "path";



export const transporter = nodemailer.createTransport({
    host: process.env.HOST,
    port: 465,
    auth: {
        user: 'riyazahmad.online@gmail.com',
        pass: 'usezmsfhvuopljqq'
    }
});



export const mailSenderFunction = async()=>{
  await transporter.sendMail({
    from:"nitish kumar",
    to:"riyazahmad.online@gmail.com",
    subject:"User Created",
    text:"do not reply to this email",
    alternatives:[
      {contentType: "text/html",
      path:path.join(__dirname, "./user.mail.html"),}
    ]
  })
}