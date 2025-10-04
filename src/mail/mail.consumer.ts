import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MailService } from './mail.service';

@Controller()
export class MailConsumer {
  constructor(private readonly mailService: MailService) {}

  @MessagePattern('user_created')
  async handleUserCreated(@Payload() data: { name: string; email: string }) {
    console.log('Received user_created event:', data);
    await this.mailService.sendWelcomeEmail(data.name, data.email);
  }

  @MessagePattern('book_rented')
  async handleBookRented(@Payload() data: { userEmail: string; userName: string; bookTitle: string }) {
    console.log('Received book_rented event:', data);
    await this.mailService.sendRentalConfirmation(
      data.userName,
      data.userEmail,
      data.bookTitle,
    );
  }
}