import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as pug from 'pug';
import * as path from 'path';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    // Create a REAL test account automatically
    this.createTestAccount();
  }

  private async createTestAccount() {
    try {
      // This creates a real Ethereal test account
      const testAccount = await nodemailer.createTestAccount();
      
      this.transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user, // Real generated email
          pass: testAccount.pass, // Real generated password
        },
      });

      console.log('✅ Ethereal credentials created:');
      console.log('   Email:', testAccount.user);
      console.log('   Password:', testAccount.pass);
      console.log('   Login at: https://ethereal.email/login');
      
    } catch (error) {
      console.error('❌ Failed to create Ethereal account:', error.message);
      // Fallback to fake credentials if API is down
      this.transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: 'fallback@ethereal.email',
          pass: 'fallback123',
        },
      });
      console.log('⚠️ Using fallback transporter');
    }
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
      console.log('✅ Welcome email sent: %s', info.messageId);
      console.log('📧 Preview URL: %s', nodemailer.getTestMessageUrl(info));
      return { success: true, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
      console.error('❌ Error sending welcome email:', error);
      return { success: false, error: error.message };
    }
  }

  async sendRentalConfirmation(userName: string, userEmail: string, bookTitle: string) {
    try {
      const templatePath = path.join(__dirname, 'templates', 'rental-confirmation.pug');
      const html = pug.renderFile(templatePath, { userName, bookTitle });

      const mailOptions = {
        from: '"Library Service" <library@example.com>',
        to: userEmail,
        subject: 'Book Rental Confirmation',
        html: html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Rental confirmation email sent: %s', info.messageId);
      console.log('📧 Preview URL: %s', nodemailer.getTestMessageUrl(info));
      return { success: true, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
      console.error('❌ Error sending rental confirmation email:', error);
      return { success: false, error: error.message };
    }
  }
}