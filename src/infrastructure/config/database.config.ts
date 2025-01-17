import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config'; // Importación de ConfigService

// Esta es una función que recibe el ConfigService
export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'), // Accede a la variable de entorno
  port: configService.get<number>('DB_PORT', 5432), // Accede a la variable de entorno
  username: configService.get<string>('DB_USERNAME', 'admin'), // Accede a la variable de entorno
  password: configService.get<string>('DB_PASSWORD', 'root'), // Accede a la variable de entorno
  database: configService.get<string>('DB_NAME', 'postgres'), // Accede a la variable de entorno
  entities: [__dirname + '/../database/entities/*.orm-entity.{js,ts}'],
  synchronize: true, // Solo en desarrollo
});
