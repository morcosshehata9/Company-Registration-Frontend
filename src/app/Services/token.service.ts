import { Injectable } from '@angular/core';

const TOKEN_KEY = 'company_token';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

constructor() { }

saveToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  removeToken() {
    localStorage.removeItem(TOKEN_KEY);

}
}
