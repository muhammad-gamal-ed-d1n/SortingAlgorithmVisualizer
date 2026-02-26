import { TestBed } from '@angular/core/testing';

import { SimulationEngine } from './simulation-engine';

describe('SimulationEngine', () => {
  let service: SimulationEngine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SimulationEngine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
