import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';


@Injectable({
  providedIn: 'root',
})
export class CommentService {
  header: object = {
    headers: {
      AUTHORIZATION: `Bearer ${localStorage.getItem('socialToken')}`,
    },
  };
  private readonly httpClient = inject(HttpClient);
  getPostComment(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}/comments?page=1&limit=10`,this.header);
  }
  CreateComment(postId:string,data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`/posts/${postId}/comments`,data,this.header)
  }
}
