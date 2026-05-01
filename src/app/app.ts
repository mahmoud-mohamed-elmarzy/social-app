import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
import { MytranslateService } from './core/services/mytranslate.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  private translate = inject(TranslateService);
  private mytranslateService = inject(MytranslateService);
  constructor(private spinner: NgxSpinnerService) {
    this.translate.setFallbackLang('en');
    if (localStorage.getItem('lang')) {
      this.translate.use(localStorage.getItem('lang')!);
      this.mytranslateService.changeDriction();
    }
  }
  ngOnInit() {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 3000);
  }
  protected readonly title = signal('appFour');
}
