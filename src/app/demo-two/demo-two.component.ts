import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-two',
  templateUrl: './demo-two.component.html',
  styleUrls: ['./demo-two.component.css']
})
export class DemoTwoComponent {

  register(name: string, course: string, isAgreed: boolean) {
    console.log('Student Name:', name);
    console.log('Selected Course:', course);
    console.log('Agreed to Terms:', isAgreed);

    if (!name || !course || !isAgreed) {
      console.warn('❌ Please fill all details and agree to the terms.');
    } else {
      console.log('✅ Registration Successful!');
    }
  }

}
