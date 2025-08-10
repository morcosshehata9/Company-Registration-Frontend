import { Routes } from '@angular/router';
import { SignupComponent } from './Pages/SignUp/signup/signup.component';
import { VerifyOtpComponent } from './Pages/Verify-OTP/verify-otp/verify-otp.component';
import { SetPasswordComponent } from './Pages/SetPassword/set-password/set-password.component';
import { LoginComponent } from './Pages/Login/login/login.component';
import { HomeComponent } from './Pages/Home/home/home.component';

export const routes: Routes = [
    {
        path:'',
        component:SignupComponent
    },
    {
        path:'signup',
        component:SignupComponent,
    },
    {
        path:'verify-otp',
        component: VerifyOtpComponent
    },
    {
        path:'set-password',
        component: SetPasswordComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path:'home',
        component: HomeComponent
    }
    
];
