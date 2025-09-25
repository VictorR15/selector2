import { TestBed } from '@angular/core/testing';

import { NgxUiSelectorService } from './ngx-ui-selector.service';

describe('NgxUiSelectorService', () => {
  let service: NgxUiSelectorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxUiSelectorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
