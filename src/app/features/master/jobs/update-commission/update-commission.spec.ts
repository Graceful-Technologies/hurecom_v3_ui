import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { UpdateCommission } from './update-commission';

describe('UpdateCommission', () => {
  let component: UpdateCommission;
  let fixture: ComponentFixture<UpdateCommission>;

  beforeEach(async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, { useValue: { job: { id: 1 } } });
    await TestBed.configureTestingModule({
      imports: [UpdateCommission],
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateCommission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
