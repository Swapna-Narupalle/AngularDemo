import { Component, ElementRef, Input, Output } from '@angular/core';

@Component({
  selector: 'app-demothree',
  templateUrl: './demothree.component.html',
  styleUrls: ['./demothree.component.css']
})
export class DemothreeComponent {

  @Input('catchInput') employeeName:string;
  @Input('test') paragraph1:HTMLParagraphElement;

  @Input('test1') paragraph2:ElementRef<any>;

  getLocation(){
    console.log(this.paragraph1);
    console.log(this.paragraph2);
    console.log(this.employeeName);
  }
}
