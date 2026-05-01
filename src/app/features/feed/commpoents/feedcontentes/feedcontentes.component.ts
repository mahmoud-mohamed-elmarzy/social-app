import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Post } from '../../../../core/models/post.interface';
import { ChaneNamePipe } from '../../../../core/pipes/changeName/chane-name-pipe';
import { PostsService } from '../../../../core/services/posts.service';
import { CommentPostComponent } from '../comment-post/comment-post.component';
import { CreatePostsComponent } from '../create-posts/create-posts.component';
import { RouterLink, RouterLinkWithHref } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PostShared } from '../../../../core/models/post-shared.interface';

@Component({
  selector: 'app-feedcontentes',
  imports: [
    FormsModule,
    ChaneNamePipe,
    CommentPostComponent,
    RouterLinkWithHref,
    CreatePostsComponent,
    RouterLink,
  ],
  templateUrl: './feedcontentes.component.html',
  styleUrl: './feedcontentes.component.css',
})
export class FeedcontentesComponent {
  private readonly postsService = inject(PostsService);
  public readonly toastrService = inject(ToastrService);
  postsList: Post[] = [];
  userId: string = '';
  userLikeId!: string;
  postLikeCounnt!: number;
  ngOnInit(): void {

    this.getHomefeedData();
  }
  getHomefeedData(): void {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        const userData = localStorage.getItem('socialUser');

        if (userData) {
          const parsedUser = JSON.parse(userData);
          this.userId = parsedUser._id;
        }
        this.postsList = res.data.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  deletePostItem(postId: string): void {
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          this.getHomefeedData();
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  clickBtnLike(post: any) {
    this.postsService.putPostLike(post._id).subscribe({
      next: (res) => {
        if (res.message === 'success') {
          const updatedLikes = res.data?.likes || res.post?.likes || [];

          post.likesCount = updatedLikes.length;
          post.likes = updatedLikes;
          this.getHomefeedData();
        }
      },
      error: (err) => {
        console.error('في مشكلة في اللايك:', err);
      },
    });
  }

  isLiked(post: any): boolean {
    return post.likes?.some((user: any) => user._id === this.userLikeId);
  }



  isShared(post: any): boolean {
    return post.isSharedByMe || false;
  }
sharepost(post: any): void {
  this.postsService.postsPost(post._id).subscribe({
    next: (res) => {
      if (res.success) {
        this.toastrService.success('تمت مشاركة المنشور بنجاح');

        this.getHomefeedData();
      }
    },
    error: (err) => {
      console.error(err);
      this.toastrService.error('حدث خطأ أثناء المشاركة');
    }
  });
}
  savePost(post: any) {
    this.postsService.savePost(post._id).subscribe({
      next: (res) => {
        if (res.message === 'success') {
          console.log(res);
          post.bookmarked = !post.bookmarked;
          post.bookmarksCount = res.data.bookmarksCount;
        }
      },
      error: (err) => console.log(err),
    });
  }
}
