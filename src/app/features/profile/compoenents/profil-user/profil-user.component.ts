import { Component, inject, OnInit } from '@angular/core';
import { Imyprofile } from '../../../../core/models/imyprofile.interface';
import { DateFormatPipe } from '../../../../core/pipes/date/date-format-pipe';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProfileUserService } from '../../../../core/services/profileuser.service';

@Component({
  selector: 'app-profil-user',
  imports: [DateFormatPipe, RouterLink],
  templateUrl: './profil-user.component.html',
  styleUrl: './profil-user.component.css',
})
export class ProfilUserComponent implements OnInit {
  private readonly profileUserService = inject(ProfileUserService);
  private readonly activatedRoute = inject(ActivatedRoute);
  userProfile: Imyprofile | null = null;

ngOnInit(): void {
  this.activatedRoute.params.subscribe(params => {
    const userId = params['id'];
    console.log('User ID Captured:', userId);
    if (userId) {
      this.getProfileUser(userId);
    }
  });
}

  getProfileUser(id: string): void {
    this.profileUserService.getuserprofile(id).subscribe({
      next: (res) => {
        if (res.success) {
          console.log(res);
          this.userProfile = res.data.user;
        }
      },
      error: (err) => console.error(err),
    });
  }
}
