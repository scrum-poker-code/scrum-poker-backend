import {Type} from 'class-transformer';
import {Types} from 'mongoose';


export class RevokeRoomRequestDto {
  @Type(() => Types.ObjectId)
  readonly member: Types.ObjectId;
}
