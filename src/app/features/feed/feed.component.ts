import { Component, inject } from '@angular/core';

import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { Post } from '../../core/models/post.interface';
import { FormsModule } from '@angular/forms';
import { ChaneNamePipe } from '../../core/pipes/changeName/chane-name-pipe';
import { SideLeftComponent } from './commpoents/side-left/side-left.component';
import { SideRightComponent } from './commpoents/side-right/side-right.component';
import { CommentPostComponent } from './commpoents/comment-post/comment-post.component';
import { CreatePostsComponent } from './commpoents/create-posts/create-posts.component';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { ProfileUserService } from '../../core/services/profileuser.service';
import { PostShared } from '../../core/models/post-shared.interface';

@Component({
  selector: 'app-feed',
  imports: [
    SideLeftComponent,
    SideRightComponent,
    RouterOutlet,
    FormsModule,
    CommentPostComponent,
    RouterLink,
    CreatePostsComponent,
    DatePipe,
  ],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {
  private readonly postsService = inject(PostsService);
  public readonly router = inject(Router);
  public readonly toastrService = inject(ToastrService);
  public readonly profileUserService = inject(ProfileUserService);
  postsList: Post[] = [];
  userId: string = '';
  bookmarked: boolean = false;
  postLikeCounnt!: number;
  userLikeId!: string;

  ngOnInit(): void {
    const userData = localStorage.getItem('socialUser');

    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.userLikeId = parsedUser._id;
    }

    this.getAllPostsData();
  }
  getAllPostsData(): void {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        this.postsList = res.data.posts;

        console.log(res.data.posts);
        const userData = localStorage.getItem('socialUser');
        if (userData) {
          const parsedUser = JSON.parse(userData);
          this.userId = parsedUser._id;
        }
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
          this.getAllPostsData();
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
          this.getAllPostsData();
        }
      },
      error: (err) => {
        console.error('في مشكلة في اللايك:', err);
      },
    });
  }

  isLiked(post: any): boolean {
    return post.likes.some((user: any) => user._id === this.userLikeId || user === this.userLikeId);
  }

  isShared(post: any): boolean {
    return post.isSharedByMe || false;
  }
  sharepost(post: any): void {
    this.postsService.postsPost(post._id).subscribe({
      next: (res) => {
        if (res.success) {
          this.toastrService.success('تمت مشاركة المنشور بنجاح');

          this.getAllPostsData();
        }
      },
      error: (err) => {
        console.error(err);
        this.toastrService.error('حدث خطأ أثناء المشاركة');
      },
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
