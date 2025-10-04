import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document} from 'mongoose';
import {CardTypeEnum} from '../enums/card-type.enum';
import {MemberDocument} from './member.schema';


export type RoomDocument = Room & Document;


@Schema()
export class Room {
  static readonly collection = 'rooms';

  @Prop({
    index: true,
  })
  key: string;

  @Prop()
  name: string;

  @Prop()
  cardType: CardTypeEnum;

  members?: MemberDocument[];
}

export const RoomSchema = SchemaFactory.createForClass(Room);
