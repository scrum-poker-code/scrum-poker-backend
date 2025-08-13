import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {User, UserDocument} from './schemas/user.schema';


@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private toursModel: Model<UserDocument>,
  ) {
    //
  }

  async find(id: number) {
    let [tour] = await this.toursModel.aggregate()
      .match({
        _id: id,
      } as Record<any, any>);

    if (!tour) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return tour;
  }
}
