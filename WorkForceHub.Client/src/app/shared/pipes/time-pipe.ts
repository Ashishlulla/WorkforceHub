import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'time',
  standalone: true
})
export class TimePipe implements PipeTransform {
  transform(value: string | null | undefined): string {

   if(!value){
    return 'Not checked in';
   }

   const [hours, minutes]= value.split(':');

   const hour = Number(hours);

   if(Number.isNaN(hour) || 
   Number.isNaN(Number(minutes)) || 
   hour < 0 || 
   hour > 23 || 
   Number(minutes) < 0 || 
   Number(minutes)> 59){
    
    return value;
   }

   const peroid = hour>=12 ? 'PM': 'AM';

   const formattedHour = hour % 12 || 12;

   return `${String(formattedHour).padStart(2,'0')}:${minutes} ${peroid}`
  }
}
