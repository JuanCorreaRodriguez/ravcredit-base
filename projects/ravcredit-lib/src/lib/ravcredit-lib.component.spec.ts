import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RavcreditLibComponent } from './ravcredit-lib.component';

describe('RavcreditLibComponent', () => {
  let component: RavcreditLibComponent;
  let fixture: ComponentFixture<RavcreditLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RavcreditLibComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RavcreditLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
