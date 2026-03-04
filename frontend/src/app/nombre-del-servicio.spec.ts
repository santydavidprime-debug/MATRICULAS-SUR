import { TestBed } from '@angular/core/testing';

import { NombreDelServicio } from './nombre-del-servicio';

describe('NombreDelServicio', () => {
  let service: NombreDelServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NombreDelServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
