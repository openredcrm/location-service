import { Test, TestingModule } from '@nestjs/testing';
import { CoutryController } from './coutry.controller';
import { CoutryService } from './coutry.service';

describe('CoutryController', () => {
  let controller: CoutryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoutryController],
      providers: [CoutryService],
    }).compile();

    controller = module.get<CoutryController>(CoutryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
