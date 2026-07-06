import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationBackToolbarComponent } from '../shared/navigation-back-toolbar.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';

@Component({
  selector: 'app-add-employee',
  imports: [RouterLink, ReactiveFormComponent, NavigationBackToolbarComponent],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss',
})
export default class AddEmployee {
  fullName = history.state.fullName;
}
