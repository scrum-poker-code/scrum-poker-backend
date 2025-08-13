import {Body, Controller, HttpCode, Post, UsePipes, ValidationPipe} from '@nestjs/common';
import {RoomsService} from './rooms.service';
import {StoreRoomRequestDto} from './dto/store-room.request.dto';
import {resolveRoom} from './resolvers/room.resolver';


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
    const room = await this.roomsService.createRoom(request);

    return room;

    return resolveRoom(room);
  }
}

