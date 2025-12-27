import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getJson(): {messega: string}{
    return {messega: "testeaqui"};
  }
}
