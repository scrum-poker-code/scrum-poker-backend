import { Module } from '@nestjs/common';
import { ConfigModule } from "../config/config.module";
import { DatabaseModule } from "../database/database.module";
import { ComponentsModule } from "../components/components.module";
import { ServeStaticModule } from "@nestjs/serve-static";
import { join } from "path";
import {requestMiddleware} from '../core/request/request.middleware';
import {ClsModule} from 'nestjs-cls';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    ComponentsModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '../../', 'public'),
    }),
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
        setup: requestMiddleware,
      },
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  //
}
