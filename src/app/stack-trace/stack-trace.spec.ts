import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StackTrace } from './stack-trace';

describe('StackTrace', () => {
  let component: StackTrace;
  let fixture: ComponentFixture<StackTrace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StackTrace],
    }).compileComponents();

    fixture = TestBed.createComponent(StackTrace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
