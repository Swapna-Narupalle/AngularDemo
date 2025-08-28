import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemothreeComponent } from './demothree.component';

describe('DemothreeComponent', () => {
  let component: DemothreeComponent;
  let fixture: ComponentFixture<DemothreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DemothreeComponent]
    });
    fixture = TestBed.createComponent(DemothreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
