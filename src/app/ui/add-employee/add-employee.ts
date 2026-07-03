import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';

@Component({
  selector: 'app-add-employee',
  imports: [RouterLink, TemplateDrivenFormComponent],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss',
})
export default class AddEmployee {}
