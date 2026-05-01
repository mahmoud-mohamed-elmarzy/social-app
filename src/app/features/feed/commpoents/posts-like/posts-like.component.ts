import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { ChaneNamePipe } from '../../../../core/pipes/changeName/chane-name-pipe';
import { RouterLink, RouterLinkWithHref } from '@angular/router';
import { CommentPostComponent } from '../comment-post/comment-post.component';
import { ToastrService } from 'ngx-toastr';
import { PostShared } from '../../../../core/models/post-shared.interface';

@Component({
  selector: 'app-posts-like',
  imports: [ChaneNamePipe, CommentPostComponent, RouterLinkWithHref, RouterLink],
  templateUrl: './posts-like.component.html',
  styleUrl: './posts-like.component.css',
})
export class PostsLikeComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  public readonly toastrService = inject(ToastrService);

  likedPosts: Post[] = [];
  userId: string = '';
  userLikeId!: string;
  ngOnInit(): void {
    this.getLikedPosts();
  }
  getLikedPosts(): void {
    const userData = localStorage.getItem('socialUser');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      this.userId = parsedUser._id;
    }
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        console.log(res.data.posts);
        this.likedPosts = res.data.posts.filter((post: any) => {
          return post.likes.some((user: any) => user === this.userId);
        });
        console.log(this.likedPosts);
      },
      error: (err) => console.log(err),
    });
  }

  deletePostItem(postId: string): void {
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          this.getLikedPosts();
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
          this.getLikedPosts();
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

          this.getLikedPosts();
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
