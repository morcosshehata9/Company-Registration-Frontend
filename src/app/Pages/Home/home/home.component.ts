import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
companyName = '';
  companyLogo = '';

  constructor(private authService: AuthService, private router:Router) {}

  ngOnInit() {

    this.authService.getProfile().subscribe({
      next: profile => {
        this.companyName = profile.englishName || profile.arabicName;
        this.companyLogo = profile.logoPath;
        console.log(this.companyLogo);
        console.log(this.companyName);

      },
      error: err => {
        console.error('Error fetching profile', err);
      }
    });
  }


    logout() {
    this.authService.logout(); // لازم يكون عندك دالة logout في AuthService
    this.router.navigate(['/login']);
  }

}
