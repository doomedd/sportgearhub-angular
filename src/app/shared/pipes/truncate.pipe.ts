import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  
  transform(value: string, limit: number = 100, suffix: string = '...'): string {
    if (!value || value.length <= limit) {
      return value;
    }
    
    // Обрізаємо текст до ліміту, не розриваючи слова
    const truncated = value.substring(0, limit);
    const lastSpace = truncated.lastIndexOf(' ');
    
    return lastSpace > 0 
      ? truncated.substring(0, lastSpace) + suffix
      : truncated + suffix;
  }
}
