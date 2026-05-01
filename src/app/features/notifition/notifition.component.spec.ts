import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotifitionComponent } from './notifition.component';

describe('NotifitionComponent', () => {
  let component: NotifitionComponent;
  let fixture: ComponentFixture<NotifitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotifitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotifitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
