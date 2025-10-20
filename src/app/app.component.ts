import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignupForeComponent } from './components/signup-fore/signup-fore.component';

@Component({
  selector: 'app-root',
  imports: [SignupForeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'signupfore';
}
