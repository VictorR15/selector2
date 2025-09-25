import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxUiSelectorComponent } from './ngx-ui-selector.component';

describe('NgxUiSelectorComponent', () => {
  let component: NgxUiSelectorComponent;
  let fixture: ComponentFixture<NgxUiSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxUiSelectorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxUiSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
