import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-set-password',
  imports:[ReactiveFormsModule],
  templateUrl: './set-password.component.html',
  styleUrls: ['./set-password.component.css']
})
export class SetPasswordComponent {

setPasswordForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.setPasswordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatchValidator });
  }

  // Custom Validator للتأكد إن الباسوردين متطابقين
  private passwordsMatchValidator(group: FormGroup) {
    const pass = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  submit() {
    if (this.setPasswordForm.invalid) {
      this.setPasswordForm.markAllAsTouched();
      return;
    }

    const email = sessionStorage.getItem('signupEmail');
    const otpCode = sessionStorage.getItem('signupOtp');

    if (!email || !otpCode) {
      alert('Missing signup details. Please restart signup process.');
      this.router.navigate(['/signup']);
      return;
    }

    const { newPassword, confirmPassword } = this.setPasswordForm.value;

      const payload = {
        Email: email,
        OtpCode: otpCode,
        NewPassword: newPassword,
        ConfirmPassword: confirmPassword
      };
      

        console.log('Payload to API:', payload); // debug

    this.authService.setPassword(payload).subscribe({
      next: res => {
        alert(res?.message ?? 'Password set successfully');
        sessionStorage.clear();
        this.router.navigate(['/login']);
      },
      error: err => {
        console.error(err);
        console.log(err);
        console.log(err?.error?.messsage);
        alert(err?.error?.message ?? 'Failed to set password');
      }
    });
  }

}
