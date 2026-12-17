import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ProfessionalDetailsTab } from './professional-details-tab';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ProfessionalDetailsTab],
  template: '<form [formGroup]="form"><app-professional-details-tab [candidateForm]="form" /></form>',
})
class TestHost {
  form = new FormGroup(Object.fromEntries(
    ["currentCompany","currentDesignation","qualification","totalExperience","relevantExperience","currentLocation","preferredLocation","currentCtc","expectedCtc","workModePreference","skills","noticePeriod","lastWorkingDay","remarks"].map(name => [name, new FormControl('')])
  ));
}

describe('ProfessionalDetailsTab', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHost] }).compileComponents();
    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it('should create within its parent candidate form', () => {
    expect(fixture.debugElement.query(By.directive(ProfessionalDetailsTab))).toBeTruthy();
  });
});
