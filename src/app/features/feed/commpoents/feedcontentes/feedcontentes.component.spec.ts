import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedcontentesComponent } from './feedcontentes.component';

describe('FeedcontentesComponent', () => {
  let component: FeedcontentesComponent;
  let fixture: ComponentFixture<FeedcontentesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedcontentesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedcontentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
