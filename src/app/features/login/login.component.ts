import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';
import { BtnLangComponent } from "../../shard/ui/btn-lang/btn-lang.component";

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, TranslateModule, BtnLangComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  loginForm: FormGroup = this.fb.group({
    login: ['', [Validators.required, Validators.minLength(3)]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });
  message: string = '';
  louding: boolean = false;
  regsiterSubmit: Subscription = new Subscription();

  showpassWord(element: HTMLInputElement): void {
    if (element.type === 'password') {
      element.type = 'text';
    } else {
      element.type = 'password';
    }
  }
  submitForm(): void {
    if (this.loginForm.valid) {
      this.louding = true;
      this.regsiterSubmit.unsubscribe();
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            console.log('Response:', res);
            localStorage.setItem('socialToken', res.data.token);
            localStorage.setItem('socialUser', JSON.stringify(res.data.user));
            this.router.navigate(['/feed']);
          }
        },
        error: (err: HttpErrorResponse) => {
          console.log('Error:', err);
          this.message = err.error.message;
          this.louding = false;
        },
        complete: () => {
          this.louding = false;
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
