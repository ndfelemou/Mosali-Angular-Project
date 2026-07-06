import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employee } from '../../../core/models/employee.model';
import { EmployeeService } from '../../../core/services/employee.service';
import { EmployeeInfoComponent } from "../../../components/employee-info/employee-info.component";

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink, EmployeeInfoComponent],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList {
  private es = inject(EmployeeService);
  employees: Employee[] = this.es.getEmployees();
}
