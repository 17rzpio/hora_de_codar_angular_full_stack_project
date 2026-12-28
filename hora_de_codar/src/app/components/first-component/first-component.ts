import { Component } from '@angular/core';

@Component({
  selector: 'app-first-component',
  standalone: false,
  styleUrl: './first-component.css',
  templateUrl: './first-component.html',
})
export class FirstComponent {
name: string = "rodrigo";
age: number = 36;
job = "programador";
hobbies = ["jogar", "ler", "estudar"];
car = {
  name: 'Ferrari',
  year: 2027,
};
}
