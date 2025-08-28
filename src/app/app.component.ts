import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  //title = 'AngularDemo';
  empName="Swapna";

  @ViewChild('paraElementref2') viewchild:ElementRef<any>;
}
