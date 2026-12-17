import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { AddEditClientLocation } from './add-edit-client-location';

describe('AddEditClientLocation', () => {
  let component: AddEditClientLocation;
  let fixture: ComponentFixture<AddEditClientLocation>;

  beforeEach(async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, { useValue: { data: { client: { id: 1 } } } });
    await TestBed.configureTestingModule({
      imports: [AddEditClientLocation],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditClientLocation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
