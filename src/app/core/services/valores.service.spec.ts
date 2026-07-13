/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { ValoresService } from './valores.service';

describe('Service: Valores', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ValoresService]
    });
  });

  it('should ...', inject([ValoresService], (service: ValoresService) => {
    expect(service).toBeTruthy();
  }));
});
