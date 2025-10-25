import { Injectable } from '@nestjs/common';
import { authenticator } from 'otplib';

@Injectable()
export class AppService {

	// constructor() {
	//   authenticator.options = { step: 30, digits: 6,};
	// }

	generateSecret(userEmail: string) {
		const secret = authenticator.generateSecret();
		const otpauthUrl = authenticator.keyuri(userEmail, 'NestJs TOTP', secret);
		return { secret, otpauthUrl };
	}

	verifyCode(token: string, secret: string): boolean {
		return authenticator.verify({ token, secret });
	}
}
