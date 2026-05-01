import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProfileUserService {
  private readonly httpClient = inject(HttpClient);

  getmyprofile(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/profile-data`);
  }
  getuserprofile(userId: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/${userId}/profile`);
  }
  putphotoProfile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('photo', file);

    return this.httpClient.put(`${environment.baseUrl}/users/upload-photo`, formData);
  }
}
