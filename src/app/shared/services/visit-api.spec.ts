import { TestBed } from '@angular/core/testing';

import { VisitApi } from './visit-api';

describe('VisitApi', () => {
  let service: VisitApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VisitApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
