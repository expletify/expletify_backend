/* eslint-disable no-unused-vars */
// OLD SMTP IMPLEMENTATION (COMMENTED OUT - DOESN'T WORK ON RENDER)
// import nodemailer, { Transporter } from 'nodemailer';
import { Resend } from 'resend';
import ejs from 'ejs';
import path from 'path';
import fs from 'fs';
import { singleton } from 'tsyringe';
import { UnknownError } from '@utils';
import juice from 'juice';

interface EmailOptions<T> {
  to: string;
  subject: string;
  templateName: string;
  templateData: T;
}

interface IEmailService {
  sendEmail<T extends ejs.Data>({ to, subject, templateName, templateData }: EmailOptions<T>): Promise<boolean | Error>;
}

@singleton()
class EmailService implements IEmailService {
  private resend: Resend;

  constructor() {
    // Initialize Resend with API key from environment
    this.resend = new Resend(process.env.RESEND_API_KEY);

    // OLD SMTP IMPLEMENTATION (COMMENTED OUT - DOESN'T WORK ON RENDER)
    // Render blocks SMTP ports (25, 587, 465) at infrastructure level
    // this.transporter = nodemailer.createTransport({
    //   service: process.env.SMTP_SERVICE,
    //   host: process.env.SMTP_HOST,
    //   port: Number(process.env.SMTP_PORT),
    //   secure: Number(process.env.SMTP_PORT) === 465,
    //   auth: {
    //     user: process.env.SMTP_USERNAME,
    //     pass: process.env.SMTP_PASSWORD,
    //   },
    // });
  }

  public async sendEmail<T extends ejs.Data>({
    to,
    subject,
    templateName,
    templateData,
  }: EmailOptions<T>): Promise<boolean | Error> {
    try {
      const templatePath = path.join(__dirname, '../../utils/templates', `${templateName}.ejs`);
      const stylesPath = path.join(__dirname, '../../utils/templates/style/master-style.css');

      const css = fs.readFileSync(stylesPath, 'utf-8');
      let html = await ejs.renderFile(templatePath, { ...templateData, css: css });

      // Inline CSS for better email client compatibility
      html = juice(html);

      // Send email using Resend API
      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || 'support@digitalclerk.in',
        to: [to],
        subject,
        html,
      });

      if (error) {
        console.error('Resend API Error:', error);
        return UnknownError.instance(error.message);
      }

      console.log('Email sent successfully:', data?.id);
      return true;

      // OLD SMTP IMPLEMENTATION (COMMENTED OUT)
      // const mailOptions = {
      //   from: process.env.EMAIL_FROM,
      //   to,
      //   subject,
      //   html,
      // };
      // const resp = await this.transporter.sendMail(mailOptions);
      // return (resp.response as string).includes('OK');
    } catch (error) {
      console.error('Email sending error:', error);
      return UnknownError.instance((error as Error).message);
    }
  }
}

export { EmailService };
