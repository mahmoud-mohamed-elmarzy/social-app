export interface PostShared{
  _id?: string;
  body?: string;
  image?: string;
  privacy?: string;
  user?: User;
  sharedPost?: PostShared | null;
  likes?: any[];
  createdAt?: string;
  commentsCount?: number;
  topComment?: TopComment;
  sharesCount?: number;
  likesCount?: number;
  isShare?: boolean;
  id?: string;
}

export interface TopComment {
  _id?: string;
  content?: string;
  commentCreator?: CommentCreator;
  post?: string;
  parentComment?: null;
  likes?: any[];
  createdAt?: string;
}

export interface CommentCreator {
  _id?: string;
  name?: string;
  username?: string;
  photo?: string;
}

export interface User {
  _id?: string;
  name?: string;
  username?: string;
  photo?: string;
  followersCount?: number;
  followingCount?: number;
  bookmarksCount?: number;
  id?: string;
}
