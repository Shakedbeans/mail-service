import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('MailService');
  
  const app = await NestFactory.create(AppModule);
  
  // TEMPORARILY DISABLE RABBITMQ FOR TESTING
  logger.log('📧 Mail Service starting (RabbitMQ disabled for testing)');
  /*
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'mail_queue',
      queueOptions: {
        durable: false,
      },
    },
  });

  await app.startAllMicroservices();
  */
  
  await app.listen(3001);
  
  logger.log('🚀 Mail Service is running!');
  logger.log('🌐 HTTP server listening on port 3001');
  logger.log('📨 Email service ready (RabbitMQ disabled for now)');
}

bootstrap();