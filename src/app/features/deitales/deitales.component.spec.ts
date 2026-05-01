import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeitalesComponent } from './deitales.component';

describe('DeitalesComponent', () => {
  let component: DeitalesComponent;
  let fixture: ComponentFixture<DeitalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeitalesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeitalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
