import { ConfigService } from '@nestjs/config'; // Importación de ConfigService

// Esta es una función que recibe el ConfigService
export const getDatabaseConfig = (configService: ConfigService) => ({
  secret: configService.get<string>('SECRET', 'secretKey'),
});
