import { Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { CommentService } from './comment.service';
import { Comment } from './comment.interface';

@Component({
  selector: 'app-comment-post',
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit {
  @Input() postId: string = '';
  private readonly commentService = inject(CommentService);

  @ViewChild('elementT') elementT!: ElementRef<HTMLTextAreaElement>;
  @ViewChild('elementI') elementI!: ElementRef<HTMLInputElement>;

  commentList: Comment[] = [];
  previewImage: string | null = null;

  ngOnInit(): void {
    this.getCommentPost();
  }

  getCommentPost(): void {
    this.commentService.getPostComment(this.postId).subscribe({
      next: (res) => (this.commentList = res.data.comments),
      error: (err) => console.log(err),
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  createComments(): void {
    const content = this.elementT.nativeElement.value.trim();
    const file = this.elementI.nativeElement.files?.[0];

    if (!content && !file) return;

    const formData = new FormData();
    formData.append('postId', this.postId);
    if (content) formData.append('content', content);
    if (file) formData.append('image', file);

    this.commentService.CreateComment(this.postId, formData).subscribe({
      next: (res) => {
        this.commentList.unshift(res.data.comment);
        this.elementT.nativeElement.value = '';
        this.elementI.nativeElement.value = '';
        this.previewImage = null; // امسح الـ preview بعد الإرسال
      },
      error: (err) => console.log(err),
    });
  }
}
