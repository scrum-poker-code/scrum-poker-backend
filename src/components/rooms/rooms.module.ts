import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {Room, RoomSchema} from './schemas/room.schema';
import {RoomsController} from './rooms.controller';
import {RoomsService} from './rooms.service';
import {UsersModule} from '../users/users.module';


@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Room.name, schema: RoomSchema, collection: Room.collection},
    ]),
    UsersModule,
  ],
  controllers: [
    RoomsController,
  ],
  providers: [
    RoomsService,
  ],
  exports: [
    MongooseModule,
    RoomsService,
  ],
})
export class RoomsModule {
  //
}
