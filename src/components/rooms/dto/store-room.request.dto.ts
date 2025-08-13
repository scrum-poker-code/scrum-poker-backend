import {Type} from 'class-transformer';
import {CardTypeEnum} from '../enums/card-type.enum';
import {IsEnum} from 'class-validator';


export class StoreRoomRequestDto {
  @Type(() => String)
  readonly name: string;

  @Type(() => String)
  readonly userName: string;

  @IsEnum(CardTypeEnum)
  readonly cardType: CardTypeEnum;
}
