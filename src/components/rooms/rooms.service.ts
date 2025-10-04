import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model, Types} from 'mongoose';
import {Room, RoomDocument} from './schemas/room.schema';
import {Member, MemberDocument} from './schemas/member.schema';
import {randomBytes} from 'crypto';
import {CardTypeEnum} from './enums/card-type.enum';


@Injectable()
export class RoomsService {
  constructor(
    @InjectModel(Room.name) private roomsModel: Model<RoomDocument>,
    @InjectModel(Member.name) private membersModel: Model<MemberDocument>,
  ) {
    //
  }

  async find(id: Types.ObjectId) {
    let [room] = await this.roomsModel.aggregate()
      .match({
        _id: id,
      } as Record<any, any>)
      .lookup({
        from: Member.collection,
        localField: '_id',
        foreignField: 'room',
        as: 'members',
      });

    if (!room) {
      throw new NotFoundException(`Room #${id} not found`);
    }

    return room;
  }

  async findByKey(key: string) {
    let [room] = await this.roomsModel.aggregate()
      .match({
        key,
      } as Record<any, any>)
      .lookup({
        from: Member.collection,
        localField: '_id',
        foreignField: 'room',
        as: 'members',
      });

    if (!room) {
      throw new NotFoundException(`Room #${key} not found`);
    }

    return room;
  }

  async createRoom(name: string, cardType: CardTypeEnum) {
    const room = new this.roomsModel({
      name,
      cardType,
      key: randomBytes(5).toString('hex').slice(0, 5),
    });

    return room.save();
  }

  async createMember(room: RoomDocument, name: string, isHost: boolean) {
    const member = new this.membersModel({
      room: room._id,
      name,
      isHost,
    });

    return member.save();
  }

  async findMember(id: Types.ObjectId) {
    return this.membersModel
      .findById(id)
      .orFail()
      .populate('room')
      .exec();
  }

  async deleteRoom(roomId: Types.ObjectId) {
    await this.membersModel.deleteMany({room: roomId});

    return this.roomsModel.deleteOne({_id: roomId});
  }

  async deleteMember(memberId: Types.ObjectId) {
    return this.membersModel.deleteOne({_id: memberId});
  }
}
