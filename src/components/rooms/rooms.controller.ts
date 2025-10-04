import {Body, Controller, HttpCode, Post, UsePipes, ValidationPipe} from '@nestjs/common';
import {RoomsService} from './rooms.service';
import {StoreRoomRequestDto} from './dto/store-room.request.dto';
import {resolveMember, resolveRoom} from './resolvers/room.resolver';
import {RoomDocument} from './schemas/room.schema';
import {MemberDocument} from './schemas/member.schema';
import {Types} from 'mongoose';
import {JoinRoomRequestDto} from './dto/join-room.request.dto';
import {RevokeRoomRequestDto} from './dto/revoke-room.request.dto';


@Controller('/rooms')
export class RoomsController {
  constructor(
    private roomsService: RoomsService,
  ) {
    //
  }


  @Post('/')
  @HttpCode(200)
  @UsePipes(new ValidationPipe({transform: true}))
  async store(@Body() request: StoreRoomRequestDto) {
    const room: RoomDocument = await this.roomsService.createRoom(request.name, request.cardType);

    const member: MemberDocument = await this.roomsService.createMember(room, request.userName, true);

    return {
      room: resolveRoom(await this.roomsService.find(<Types.ObjectId>room._id)),
      member: resolveMember(member, true),
    };
  }

  @Post('/join')
  @HttpCode(200)
  @UsePipes(new ValidationPipe({transform: true}))
  async join(@Body() request: JoinRoomRequestDto) {
    const room: RoomDocument = await this.roomsService.findByKey(request.key);

    const member: MemberDocument = await this.roomsService.createMember(room, request.userName, false);

    return {
      room: resolveRoom(await this.roomsService.find(<Types.ObjectId>room._id)),
      member: resolveMember(member, true),
    };
  }

  @Post('/revoke')
  @HttpCode(204)
  @UsePipes(new ValidationPipe({transform: true}))
  async revoke(@Body() request: RevokeRoomRequestDto) {
    const member: MemberDocument = await this.roomsService.findMember(request.member);

    if (member.isHost) {
      await this.roomsService.deleteRoom(member.room);
    } else {
      await this.roomsService.deleteMember(<Types.ObjectId>member._id);
    }

    return null;
  }
}

