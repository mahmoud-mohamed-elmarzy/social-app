import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PostsService } from '../../../../core/services/posts.service';
import { ProfileUserService } from '../../../../core/services/profileuser.service';

@Component({
  selector: 'app-create-posts',
  imports: [ReactiveFormsModule],
  templateUrl: './create-posts.component.html',
  styleUrls: ['./create-posts.component.css'],
})
export class CreatePostsComponent implements OnInit {
  content: FormControl = new FormControl();
  privacy: FormControl = new FormControl('public');
  saveFile!: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  img!:string;
  constructor(private postsService: PostsService) {}
  private readonly profileUserService = inject(ProfileUserService);
  @Output() postCreated = new EventEmitter<void>();

  ngOnInit(): void {
    this.getphotoposts();
  }
  changeImg(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.saveFile = input.files[0];

      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.saveFile);
      fileReader.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result;
      };
    }
  }

  showImgUrl(): void {
    this.imgUrl = '';
  }
  submitFrom(e: Event, element: HTMLFormElement): void {
    e.preventDefault();
    const formData = new FormData();

    if (this.content.value) {
      formData.append('body', this.content.value);
    }
    if (this.privacy.value) {
      formData.append('privacy', this.privacy.value);
    }
    if (this.saveFile) {
      formData.append('image', this.saveFile);
    }

    this.postsService.createPosts(formData).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          element.reset();
          this.imgUrl = '';
          this.postCreated.emit();
        }
      },
      error: (err) => console.log(err),
    });
  }

  getphotoposts(): void {
    this.profileUserService.getmyprofile().subscribe({
      next: (res) => {
        this.img=res.data.user.photo;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
