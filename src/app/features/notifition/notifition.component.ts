import { Component, inject } from '@angular/core';
import { Inotification } from '../../core/models/inotification.interface';
import { NotifictionService } from '../../core/services/notifiction.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-notifition',
  imports: [DatePipe],
  templateUrl: './notifition.component.html',
  styleUrl: './notifition.component.css',
})
export class NotifitionComponent {
  notificationList: Inotification[] = [];
  private readonly notifictionService = inject(NotifictionService);
  notiflieListLength!: number;
  markAsRead(notificationId: string): void {
    this.notifictionService.MarkNotificationAsRead(notificationId).subscribe({
      next: (res) => {
        if (res.success) {
          console.log('Notification marked as read');

          const notif = this.notificationList.find((n) => n._id === notificationId);
          if (notif) {
            notif.isRead = true;
          }

          if (this.notiflieListLength > 0) {
            this.notiflieListLength--;
          }
        }
      },
      error: (err) => console.log(err),
    });
  }
}
