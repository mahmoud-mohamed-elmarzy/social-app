import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { Ifollwers } from '../../../../core/models/ifollwers.interface';
import { SearchfllowersPipe } from '../../../../core/pipes/searchFollowers/searchfollowers-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-side-right',
  imports: [SearchfllowersPipe, FormsModule],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent implements OnInit {
  private readonly authService = inject(AuthService);
  listFollower: Ifollwers[] = [];
  inputData: string = '';
  ngOnInit(): void {
    this.getfollowers();
  }

  getfollowers(): void {
    this.authService.getfollwers().subscribe({
      next: (res) => {
        this.listFollower = res.data.suggestions;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  putfollwer(post: string) {
    this.authService.putfollwers(post).subscribe({
      next: (res) => {
        console.log(res);
        this.getfollowers()
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
