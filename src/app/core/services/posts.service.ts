import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Post } from '../models/post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);
  savedPosts: any[] = [];

  getAllPosts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts`);
  }
  getHomeFeed(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/feed?only=following&limit=10`);
  }
  createPosts(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts`, data);
  }
  getSinglePost(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}`);
  }
  deletePost(postId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`);
  }
  getPostLike(postId: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/posts/${postId}/likes?page=1&limit=20`);
  }
  putPostLike(postId: string): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/posts/${postId}/like`, {});
  }

  savePost(postId: string): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/posts/${postId}/bookmark`, {});
  }
  getsavePost(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/bookmarks`, {});
  }
postsPost(postId: string,): Observable<any> {

  return this.httpClient.post(`${environment.baseUrl}/posts/${postId}/share`,{  });
}
  getUserId(): string | null {
    const userData = localStorage.getItem('socialUser');
    if (!userData) return null;
    const parsedData = JSON.parse(userData);
    console.log(parsedData);
    return parsedData?._id;
  }
}
