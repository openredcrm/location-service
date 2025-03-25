import { Test, TestingModule } from '@nestjs/testing';
import { CoutryService } from './coutry.service';

describe('CoutryService', () => {
  let service: CoutryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CoutryService],
    }).compile();

    service = module.get<CoutryService>(CoutryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
