import nodemailer from "nodemailer";
import SMTPConnection from "nodemailer/lib/smtp-connection";
import path from "path";

if (!process.env.SMTP_HOST) {
}

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  auth: {
    user: "riyazahmad.online@gmail.com",
    pass: "usezmsfhvuopljqq",
  },
});

export interface mailOptionsSenderType {
  to: string;
  subject: string;
  alternatives: 
    {
      contentType: string;
      path: string;
    }
  ;
}

export const mailSenderFunction = async (mailOptionsSender:mailOptionsSenderType) => {
  await transporter.sendMail({
    
    to: mailOptionsSender.to,
    subject: mailOptionsSender.subject,
    alternatives: [
      {
        contentType: "text/html",
        path: mailOptionsSender.alternatives.path,
      },
    ],
  });
};
