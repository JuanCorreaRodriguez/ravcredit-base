import { TestBed } from '@angular/core/testing';

import { RavcreditLibService } from './ravcredit-lib.service';

describe('RavcreditLibService', () => {
  let service: RavcreditLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RavcreditLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
