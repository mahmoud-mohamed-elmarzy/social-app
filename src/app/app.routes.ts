import { Routes } from '@angular/router';
import { AuthlayoutComponent } from './layouts/authlayout/authlayout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { ForgotPasswordComponent } from './features/forgot-password/forgot-password.component';
import { FeedComponent } from './features/feed/feed.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { authGuard } from './core/auth/guards/auth-guard';
import { gesterGuard } from './core/auth/guards/gester-guard';
import { DeitalesComponent } from './features/deitales/deitales.component';
import { MypostsComponent } from './features/feed/commpoents/myposts/myposts.component';
import { PostsLikeComponent } from './features/feed/commpoents/posts-like/posts-like.component';
import { SaveComponent } from './features/feed/commpoents/save/save.component';
import { FeedcontentesComponent } from './features/feed/commpoents/feedcontentes/feedcontentes.component';
import { MyProfileComponent } from './features/profile/compoenents/my-profile/my-profile.component';
import { ProfilUserComponent } from './features/profile/compoenents/profil-user/profil-user.component';
import { NotifitionComponent } from './features/notifition/notifition.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: AuthlayoutComponent,
    canActivate: [gesterGuard],
    children: [
      { path: 'login', component: LoginComponent,title:"login page" },
      { path: 'register', component: RegisterComponent,title:"Register Page" },
      { path: 'forget', component: ForgotPasswordComponent,title:"ForgotPassword Page" },
    ],
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'feed', component: FeedComponent ,title:"feed Page",children:[
        {path:'myposts',component:MypostsComponent,title:"myposts Page"},
        {path:'postlike',component:PostsLikeComponent,title:"PosttLike Page"},
        {path:'save',component:SaveComponent,title:"save Page"},
        {path:'feedcontent',component:FeedcontentesComponent,title:"feedcontent Page"},
      ]},
      { path: 'profileUser/:id', component: ProfilUserComponent ,title:"ProfileUser Page"},
      { path: 'myprofile', component: MyProfileComponent ,title:"your Profile Page"},
      { path: 'notification', component: NotifitionComponent ,title:"Notification page" },
      { path: 'change', component: ChangePasswordComponent ,title:" ChangePassword Page"},
      { path: 'deitales/:id', component: DeitalesComponent ,title:" Deitales Page"},
    ],
  },
  { path: '**', component: NotFoundComponent,title:"Not Found Page " },
];
