import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as pug from 'pug';
import * as path from 'path';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    // Create a test account at ethereal.email (fake SMTP service)
    this.createTestAccount().then(() => {
      console.log('Mail service initialized');
    });
  }

  private async createTestAccount() {
    // Create a test account (in production, use real SMTP credentials)
    const testAccount = await nodemailer.createTestAccount();
    
    this.transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user, // Generated test email
        pass: testAccount.pass, // Generated password
      },
    });

    console.log('Ethereal credentials:', {
      user: testAccount.user,
      pass: testAccount.pass
    });
  }

  async sendWelcomeEmail(name: string, email: string) {
    try {
      const templatePath = path.join(__dirname, 'templates', 'welcome-email.pug');
      const html = pug.renderFile(templatePath, { name });

      const mailOptions = {
        from: '"Library Service" <library@example.com>',
        to: email,
        subject: 'Welcome to Our Library!',
        html: html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      
      console.log('Welcome email sent: %s', info.messageId);
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
      
      return { success: true, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
      console.error('Error sending welcome email:', error);
      return { success: false, error: error.message };
    }
  }

  async sendRentalConfirmation(userName: string, userEmail: string, bookTitle: string) {
    try {
      const templatePath = path.join(__dirname, 'templates', 'rental-confirmation.pug');
      const html = pug.renderFile(templatePath, { 
        userName, 
        bookTitle,
        rentalDate: new Date().toLocaleDateString()
      });

      const mailOptions = {
        from: '"Library Service" <library@example.com>',
        to: userEmail,
        subject: `Rental Confirmation: ${bookTitle}`,
        html: html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      
      console.log('Rental confirmation email sent: %s', info.messageId);
      console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
      
      return { success: true, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
      console.error('Error sending rental confirmation email:', error);
      return { success: false, error: error.message };
    }
  }
}