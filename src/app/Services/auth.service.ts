import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = "http://localhost:5004/api/Auth";

constructor(private httpclient: HttpClient) { }


signUp(data: FormData): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/signup`, data);
  }

  validateOtp(data:any): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/validate-otp`, data);
  }

  setPassword(data:any): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/set-password`, data);
  }

  login(data:any): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/login`, data);
  }

  getProfile(): Observable<any> {
    return this.httpclient.get(`${this.baseUrl}/profile`);
  }

  logout() {
  localStorage.removeItem('token'); // أو sessionStorage حسب اللي بتستخدمه
}

}
