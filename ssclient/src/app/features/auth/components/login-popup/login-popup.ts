import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { ToastAbstractComponent } from '../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-login-popup',
  imports: [ReactiveFormsModule, ClickableComponent],
  templateUrl: './login-popup.html',
  styleUrl: './login-popup.css',
})
export class LoginPopup extends ToastAbstractComponent {

  constructor(private authService: AuthService) { super() }


  onSubmitHandler = () => {
    const { email, password } = this.loginForm.getRawValue();

    if (!email || !password) {
      return;
    }

    this.authService.login({ email, password }).subscribe({
      next: resp => this.showSuccess(resp.message),
      error: err => this.showFail(err.error.message)
    })
  }

  loginForm = new FormGroup({
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.email, Validators.required]
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
  });
}
