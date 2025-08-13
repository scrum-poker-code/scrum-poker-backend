import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document, ObjectId, Types} from 'mongoose';


export type UserDocument = User & Document;


@Schema()
export class User {
  static readonly collection = 'users';

  @Prop()
  name: string;

  @Prop()
  deviceId: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
