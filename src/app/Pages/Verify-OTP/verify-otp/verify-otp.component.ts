import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-verify-otp',
  imports:[ReactiveFormsModule],
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.css']
})
export class VerifyOtpComponent {

verifyOtpForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.verifyOtpForm = this.fb.group({
      email: [
        sessionStorage.getItem('signupEmail') || '',
        [Validators.required, Validators.email]
      ],
      otpCode: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(6)]]
    });
  }

  submit() {
    if (this.verifyOtpForm.invalid) {
      this.verifyOtpForm.markAllAsTouched();
      return;
    }

    const { email, otpCode } = this.verifyOtpForm.value;

    this.authService.validateOtp({ email, otpCode }).subscribe({
      next: res => {
        alert(res?.message ?? 'OTP OK');
        sessionStorage.setItem('signupOtp', otpCode);
        this.router.navigate(['/set-password']);
      },
      error: err => {
        console.error(err);
        alert(err?.error?.message ?? 'Invalid OTP');
      }
    });
  }

}
