import { PostShared } from "./post-shared.interface";

export interface Post {
  _id: string;
  body: string;
  image: string;
  privacy: string;
  user?: User;
  sharedPost: PostShared | null;
  likes: any[];
  createdAt: string;
  commentsCount: number;
  topComment: null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}

export interface User {
  [x: string]: any;
  _id: string;
  name: string;
  username: string;
  photo: string;
}
