import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {Room, RoomSchema} from './schemas/room.schema';
import {RoomsController} from './rooms.controller';
import {RoomsService} from './rooms.service';
import {Member, MemberSchema} from './schemas/member.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Room.name, schema: RoomSchema, collection: Room.collection},
      {name: Member.name, schema: MemberSchema, collection: Member.collection},
    ]),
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
