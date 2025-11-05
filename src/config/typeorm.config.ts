import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  TypeOrmModuleAsyncOptions,
  TypeOrmModuleOptions,
} from '@nestjs/typeorm';
import { join } from 'path';

function createTypeOrmOptions(
  configService: ConfigService,
): TypeOrmModuleOptions {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  const get = (key: string, fallback?: any) => configService.get(key, fallback);

  return {
    type: 'mysql',
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    host: get('DB_HOST', 'localhost'),
    port: Number(get('DB_PORT', 3306)),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    username: get('DB_USERNAME', 'root'),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    password: get('DB_PASSWORD', ''),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    database: get('DB_DATABASE', 'musiconline1'),
    entities: [join(__dirname, '/../**/*.entity.{ts,js}')],

    // Đồng bộ database (chỉ true khi dev)
    synchronize: true,
    logging: false,

    // Cấu hình encoding và tối ưu kết nối
    charset: 'utf8mb4',
    extra: {
      connectionLimit: 10,
      waitForConnections: true,
    },

    // Tự động load entity mà không cần import thủ công trong module
    autoLoadEntities: true,

    // Debug khi ở môi trường dev
    debug: process.env.NODE_ENV !== 'production',
    verboseRetryLog: true,
  };
}

export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [join(__dirname, '..', '..', '.env')],
    }),
  ],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) =>
    createTypeOrmOptions(configService),
};
