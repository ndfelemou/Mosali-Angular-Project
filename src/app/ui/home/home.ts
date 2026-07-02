import { Component } from '@angular/core';
import { Toolbar } from '../../components/toolbar/toolbar';
import { EmployeeList } from './employee-list/employee-list';

@Component({
  selector: 'app-home',
  imports: [Toolbar, EmployeeList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export default class Home {}
