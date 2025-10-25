import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('generate')
  async generate() {
	  const userEmail = 'user@example.com'; 
	  const { secret, otpauthUrl } = this.appService.generateSecret(userEmail);

	  return { secret, otpauthUrl}; 
  }

  @Get('verify')
  verify(@Query('token') token: string, @Query('secret') secret: string) {
	  const isValid = this.appService.verifyCode(token, secret);
	  return { valid: isValid };
  }
}
