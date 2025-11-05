import { Test, TestingModule } from '@nestjs/testing';
import { SongController } from './song.controller';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
describe('SongController', () => {
  let controller: SongController;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SongController],
    }).compile();

    controller = module.get<SongController>(SongController);
  });

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  it('should be defined', () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    expect(controller).toBeDefined();
  });
});
