import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { PersonalDetailsTab } from './personal-details-tab';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, PersonalDetailsTab],
  template: '<form [formGroup]="form"><app-personal-details-tab [candidateForm]="form" /></form>',
})
class TestHost {
  form = new FormGroup(Object.fromEntries(
    ["mobileNumber","name","email","gender","alternateMobileNumber","dateOfBirth","source"].map(name => [name, new FormControl('')])
  ));
}

describe('PersonalDetailsTab', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHost] }).compileComponents();
    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it('should create within its parent candidate form', () => {
    expect(fixture.debugElement.query(By.directive(PersonalDetailsTab))).toBeTruthy();
  });
});
