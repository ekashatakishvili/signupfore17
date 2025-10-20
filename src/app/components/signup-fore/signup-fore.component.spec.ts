import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupForeComponent } from './signup-fore.component';

describe('SignupForeComponent', () => {
  let component: SignupForeComponent;
  let fixture: ComponentFixture<SignupForeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignupForeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignupForeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
