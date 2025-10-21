
import { Component, OnInit} from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SignupValidators } from '../../shared/validators/signup-validators.class';

@Component({
  selector: 'app-signup-fore',
  imports: [ReactiveFormsModule],
  templateUrl: './signup-fore.component.html',
  styleUrl: './signup-fore.component.scss'
})
export class SignupForeComponent implements OnInit {
  form: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: this.fb.control(null, [Validators.email, Validators.required]),
      username: this.fb.control(null, [Validators.required, Validators.minLength(8), SignupValidators.endsWith]),
      password: this.fb.control(null, [Validators.required,SignupValidators.containsUppercaseAndDigit])
    });
  }
    ngOnInit() {
      this.password.valueChanges.subscribe(e=> console.log(this.password))

    }
  onSubmit(event: Event): void {
    this.submitted = true;
    console.log(this.form.value);
    
  }

  public get email(): FormControl {
    return this.form.get('email') as FormControl;
  }

  public get username(): FormControl {
    return this.form.get('username') as FormControl;
  }

  public get password(): FormControl {
    return this.form.get('password') as FormControl;
  }
}