import {Module} from '@nestjs/common';
import {RoomsModule} from './rooms/rooms.module';

@Module({
  imports: [
    RoomsModule,
  ],
  providers: [
    //
  ],
  exports: [
    //
  ],
})
export class ComponentsModule {
  //
}
