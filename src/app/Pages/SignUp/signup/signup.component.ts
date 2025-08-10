import { Component, } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { Route, Router } from '@angular/router';
import { FormBuilder, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports:[ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  signupForm!: FormGroup;
  logo?: File;

  constructor(private authService: AuthService, private router:Router, private fb: FormBuilder) { this.signupForm = this.fb.group({
      nameAr: ['', Validators.required],
      nameEn: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      websiteUrl: [''],
      logo: [null]});
  }

/*
  onFileSelected(event: any) {
    this.logo = event.target.files[0];
    this.signupForm.patchValue({ logo: this.logo });
  }*/

    logoPreview: string | ArrayBuffer | null = null;

onFileSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    this.logo = file; // تخزين الملف في المتغير
    this.signupForm.patchValue({ logo: file }); // حفظه في الفورم كمان

    const reader = new FileReader();
    reader.onload = () => {
      this.logoPreview = reader.result;
    };
    reader.readAsDataURL(file);
  }
}






  onSubmit() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

      const formData = new FormData();
    formData.append('nameAr', this.signupForm.get('nameAr')?.value);
    formData.append('nameEn', this.signupForm.get('nameEn')?.value);
    formData.append('email', this.signupForm.get('email')?.value);
    if (this.signupForm.get('phoneNumber')?.value) {
      formData.append('phoneNumber', this.signupForm.get('phoneNumber')?.value);
    }
    if (this.signupForm.get('websiteUrl')?.value) {
      formData.append('websiteUrl', this.signupForm.get('websiteUrl')?.value);
    }
    if (this.logo) {
      formData.append('logo', this.logo);
    }

    this.authService.signUp(formData).subscribe({
      next: res => {
        alert(res?.message ?? 'OTP sent'); 
        sessionStorage.setItem('signupEmail', this.signupForm.get('email')?.value);
        this.router.navigate(['/verify-otp']);
      },
      error: err => {
        console.error(err);
        alert(err?.error?.message ?? 'Sign up failed');
      }
    });


  }

}
