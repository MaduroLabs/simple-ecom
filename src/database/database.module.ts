import { Module } from "@nestjs/common"
import { ConfigService, ConfigModule } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { User } from "./typeorm/entities/User"

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        type: "mongodb",
        url: process.env.DATABASE_URL,
        database: "data",
        // url: '<REDACTED_MONGODB_URI>',
        entities: [User],
        useUnifiedTopology: true,
        synchronize: true,
        logging: true,
        ssl: true // Enable SSL for secure connections
      })
    })
  ]
})
export class DatabaseModule {}
