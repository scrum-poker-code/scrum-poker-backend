import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {Room, RoomDocument} from './schemas/room.schema';
import {StoreRoomRequestDto} from './dto/store-room.request.dto';


@Injectable()
export class RoomsService {
  constructor(
    @InjectModel(Room.name) private roomsModel: Model<RoomDocument>,
  ) {
    //
  }

  async find(id: number) {
    let [room] = await this.roomsModel.aggregate()
      .match({
        _id: id,
      } as Record<any, any>);

    if (!room) {
      throw new NotFoundException(`Room #${id} not found`);
    }

    return room;
  }

  async createRoom(request: StoreRoomRequestDto) {
    const room = new this.roomsModel(request);

    return room.save();
  }
}
