import { Pipe, PipeTransform } from '@angular/core';
import { Ifollwers } from '../../models/ifollwers.interface';

@Pipe({
  name: 'searchfllowers',
})
export class SearchfllowersPipe implements PipeTransform {
  transform(allList: Ifollwers[], searchWord: string): Ifollwers[] {
    return allList.filter((item) => item.name.toLowerCase().includes(searchWord.toLowerCase()));
  }
}
