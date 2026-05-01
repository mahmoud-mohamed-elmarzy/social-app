import { Component, HostListener, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { ProfileUserService } from '../../../../core/services/profileuser.service';
import { NotifictionService } from '../../../../core/services/notifiction.service';
import { DatePipe } from '@angular/common';
import { Inotification } from '../../../../core/models/inotification.interface';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, DatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly profileUserService = inject(ProfileUserService);
  private readonly notifictionService = inject(NotifictionService);
  img!: string;
  notiflieListLength!: number;
  modifiedCountzero!: number;
  isDropdownOpen = false;
  notificationList: Inotification[] = [];
  unreadCount: number = 0;
  ngOnInit(): void {
    initFlowbite();
    this.getphotoposts();
    this.getnotiferLength();
    this.getNotifiction();
  }
  logOut(): void {
    this.authService.signOut();
  }
  getphotoposts(): void {
    this.profileUserService.getmyprofile().subscribe({
      next: (res) => {
        console.log(res.data.user.photo);
        this.img = res.data.user.photo;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getNotifiction(): void {
    this.notifictionService.GetNotifications().subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res.data.notifications);
          this.notificationList = res.data.notifications;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getnotiferLength(): void {
    this.notifictionService.GetUnreadCount().subscribe({
      next: (res) => {
        if (res.success) {
          console.log('this.comment', res);
          this.notiflieListLength = res.data.unreadCount;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  MarkAllAsReadAll(): void {
    this.notifictionService.MarkAllAsRead().subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res);
          this.modifiedCountzero = res.datamodifiedCount;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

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
  toggleNotifications(event: Event) {
    event.stopPropagation();
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  @HostListener('document:click')
  closeDropdown() {
    this.isDropdownOpen = false;
  }
}
