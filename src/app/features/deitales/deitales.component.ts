import { PostsService } from './../../core/services/posts.service';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from '../feed/commpoents/comment-post/comment-post.component';
import { ToastrService } from 'ngx-toastr';
import { PostShared } from '../../core/models/post-shared.interface';

@Component({
  selector: 'app-deitales',
  imports: [CommentPostComponent],
  templateUrl: './deitales.component.html',
  styleUrl: './deitales.component.css',
})
export class DeitalesComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  public readonly router = inject(Router);
  public readonly toastrService = inject(ToastrService);
  private readonly activatedRoute = inject(ActivatedRoute);
  postId: string = '';
  postDietailes: Post = {} as Post;
  userLikeId!: string;

  userId: any;
  ngOnInit(): void {

    this.getId();
  }
  getId(): void {
    this.activatedRoute.paramMap.subscribe((pram) => {
      console.log(pram.get('id'));
      this.postId = pram.get('id')!;
      this.getPostDeitales();
    });
  }
  getPostDeitales(): void {
    this.postsService.getSinglePost(this.postId).subscribe({
      next: (res) => {
        console.log("post detalis",res);
        this.postDietailes = res.data.post;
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
          this.getPostDeitales();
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
          this.getPostDeitales();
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

        this.getPostDeitales();
      }
    },
    error: (err) => {
      console.error(err);
      this.toastrService.error('حدث خطأ أثناء المشاركة');
    }
  });
}
  savePost(post: any) {
    this.postsService.savePost(post).subscribe({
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
