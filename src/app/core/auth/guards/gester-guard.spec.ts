import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { gesterGuard } from './gester-guard';

describe('gesterGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => gesterGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
