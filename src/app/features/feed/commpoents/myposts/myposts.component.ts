import { Component, inject, OnInit } from '@angular/core';
import { CommentPostComponent } from '../comment-post/comment-post.component';
import { Post } from '../../../../core/models/post.interface';
import { PostsService } from '../../../../core/services/posts.service';
import { RouterLink, RouterLinkWithHref } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-myposts',
  imports: [CommentPostComponent, RouterLinkWithHref, RouterLink],
  templateUrl: './myposts.component.html',
  styleUrl: './myposts.component.css',
})
export class MypostsComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  public readonly toastrService = inject(ToastrService);

  postsList: Post[] = [];
  userId: string = '';
  userLikeId!: string;
  postLikeCounnt!: number;
  isLoading: boolean = true;
  ngOnInit(): void {
    this.getUserPosts();
  }

  getUserPosts(): void {
    this.postsService.getHomeFeed().subscribe({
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
          this.postsService.getAllPosts();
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
          this.getUserPosts();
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

          this.getUserPosts();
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
