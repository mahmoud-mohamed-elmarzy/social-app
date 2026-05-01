import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostsLikeComponent } from './posts-like.component';

describe('PostsLikeComponent', () => {
  let component: PostsLikeComponent;
  let fixture: ComponentFixture<PostsLikeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsLikeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostsLikeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
