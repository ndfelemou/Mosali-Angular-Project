import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';

@Component({
  selector: 'app-add-employee',
  imports: [RouterLink, ReactiveFormComponent],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss',
})
export default class AddEmployee {}
