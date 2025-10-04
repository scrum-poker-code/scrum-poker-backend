import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document, Types} from 'mongoose';
import {Room} from './room.schema';


export type MemberDocument = Member & Document;


@Schema()
export class Member {
  static readonly collection = 'members';

  // Each user belongs to one room
  @Prop({
    type: Types.ObjectId,
    ref: Room.name,
  })
  room: Types.ObjectId;

  @Prop()
  name: string;

  @Prop()
  isHost: boolean;

  @Prop()
  score: string;
}

export const MemberSchema = SchemaFactory.createForClass(Member);
