import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document, ObjectId, Types} from 'mongoose';
import {CardTypeEnum} from '../enums/card-type.enum';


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

  @Prop()
  members: [any];
}

export const RoomSchema = SchemaFactory.createForClass(Room);
