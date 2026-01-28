import { TestBed } from '@angular/core/testing';

import { TenistaService } from './tenista.service';

describe('TenistaService', () => {
  let service: TenistaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenistaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
