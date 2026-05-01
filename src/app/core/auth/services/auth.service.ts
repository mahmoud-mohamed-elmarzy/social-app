import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  signUp(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + '/users/signup', data);
  }
  signIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + '/users/signin', data);
  }
  signOut(): void {
    this.router.navigate(['/login']);
    localStorage.removeItem('socialToken');
    localStorage.removeItem('socialUser');
  }
  getfollwers():Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/users/suggestions?limit=10`);
  }
  putfollwers(userId:string):Observable<any>{
    return this.httpClient.put(`${environment.baseUrl}/users/${userId}/follow`,{});
  }

}
