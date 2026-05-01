import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'chaneName',
})
export class ChaneNamePipe implements PipeTransform {

  transform(username: string):string {
    return "Mr/" +username;
  }

}
