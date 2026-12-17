import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { AddEditClientSpoc } from './add-edit-client-spoc';

describe('AddEditClientSpoc', () => {
  let component: AddEditClientSpoc;
  let fixture: ComponentFixture<AddEditClientSpoc>;

  beforeEach(async () => {
    TestBed.overrideProvider(MAT_DIALOG_DATA, { useValue: { data: { client: { id: 1 } } } });
    await TestBed.configureTestingModule({
      imports: [AddEditClientSpoc],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditClientSpoc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
