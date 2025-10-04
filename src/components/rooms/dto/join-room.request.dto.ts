import {Type} from 'class-transformer';


export class JoinRoomRequestDto {
  @Type(() => String)
  readonly key: string;

  @Type(() => String)
  readonly userName: string;
}
