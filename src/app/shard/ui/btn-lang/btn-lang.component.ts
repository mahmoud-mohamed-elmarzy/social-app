import { Component, inject } from '@angular/core';
import { MytranslateService } from '../../../core/services/mytranslate.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'btnLang',
  imports: [],
  templateUrl: './btn-lang.component.html',
  styleUrl: './btn-lang.component.css',
})
export class BtnLangComponent {
  private readonly mytranslateService=inject(MytranslateService);
  readonly translateService=inject(TranslateService);
  change(lang:string): void {
    this.mytranslateService.changeLang(lang);
  }
}
