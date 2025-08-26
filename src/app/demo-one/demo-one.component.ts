import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-one',
  templateUrl: './demo-one.component.html',
  styleUrls: ['./demo-one.component.css']
})
export class DemoOneComponent {

  
  //Textbox (input event)
  TextboxChange(event:Event) {
    console.log(event);
    //const value = event.target.value;
    const value = (event.target as HTMLInputElement).value;
    console.log(value);
    alert('Textbox value changed: ' + value);
  }

  //Button (click event) 
  ButtonClick() {
   // const clicked = (event.target as HTMLButtonElement).value;
    alert('Button clicked!');
    console.log("Button is clicked!!!");
  }

  //Dropdown (change event)
  DropdownChange(event: Event) {
    const selected = (event.target as HTMLSelectElement).value;
    alert('You selected: ' + selected);
    console.log('You selected: ' + selected);

  }

  //Checkbox (change event)
  CheckboxToggle(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      alert('Checkbox is checked!');
    } else {
      alert('Checkbox is unchecked!');
    }
  }
}
