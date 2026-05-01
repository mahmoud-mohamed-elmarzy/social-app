import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormat',
  standalone: true
})
export class DateFormatPipe implements PipeTransform {

  transform(value: string | Date | undefined): string {
    if (!value) return 'N/A';

    const date = new Date(value);
    const now = new Date();

    const age = now.getFullYear() - date.getFullYear();

    if (age > 0 && age < 100) {
      return `${age} Years old`;
    }

    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
}
