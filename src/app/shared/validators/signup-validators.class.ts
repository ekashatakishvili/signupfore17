import { AbstractControl, ValidationErrors } from '@angular/forms';

export class SignupValidators {
  static endsWith(
    control: AbstractControl
  ): ValidationErrors | null {
    const value = control.value;
    const digits = [0,1,2,3,4,5,6,7,8,9];
    
    if(value &&!digits.some(element => value.endsWith(element))) {
      return { endsWith: true };
    }
    
    return null;
  }


static containsUppercaseAndDigit(
    control: AbstractControl
  ): ValidationErrors | null {
    const value = control.value as string;
    const digits = [0,1,2,3,4,5,6,7,8,9];
    
    //if(value &&!digits.some(element => value.endsWith(element))) {
     // return { endsWith: true };
    //}
    
   // return null;
  //}
  //}
  if(value) {
    const hasDigits = digits.some((element: number) => value.includes(element.toString()));
    const asciiNumbers = value.split('').map((o: string) => o.charCodeAt(0));
      const hasUppercaseChars = asciiNumbers.some((number: number) => number >= 65 && number <= 90);

    if(!hasDigits || !hasUppercaseChars) {
   return { containsUppercaseAndDigit: true }
   }
   }

    return null;
    }
 }