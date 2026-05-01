import { Component, inject } from '@angular/core';
import { ProfileUserService } from '../../../../core/services/profileuser.service';
import { Imyprofile } from '../../../../core/models/imyprofile.interface';
import { RouterLink } from '@angular/router';
import { DateFormatPipe } from '../../../../core/pipes/date/date-format-pipe';
@Component({
  selector: 'app-my-profile',
  imports: [RouterLink, DateFormatPipe],
  templateUrl: './my-profile.component.html',
  styleUrl: './my-profile.component.css',
})
export class MyProfileComponent {
  private readonly profileService = inject(ProfileUserService);
  userProfile: Imyprofile | null = null;
  reoltPro: boolean = false;
  ngOnInit(): void {
    this.getMyProfile();
  }

  getMyProfile(): void {
    this.profileService.getmyprofile().subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res.data.user);
          this.userProfile = res.data.user;
        }
      },
      error: (err) => console.error(err),
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.profileService.putphotoProfile(file).subscribe({
        next: (res) => {
          if (res.success) {
            console.log('Success:', res);
            this.getMyProfile();
          }
        },
        error: (err) => {
          console.log('Error:', err);
        },
      });
    }
  }
}
