import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotifictionService {
  private readonly httpClient = inject(HttpClient);
  GetNotifications(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/notifications?unread=false&page=1&limit=10`);
  }
  GetUnreadCount(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/notifications/unread-count`);
  }
  MarkNotificationAsRead(NotfiledId: string): Observable<any> {
    return this.httpClient.patch(
      environment.baseUrl + `/notifications/${NotfiledId}/read`,
      {},
    );
  }
  MarkAllAsRead(): Observable<any> {
    return this.httpClient.patch(environment.baseUrl + `/notifications/read-all`, {});
  }
}
