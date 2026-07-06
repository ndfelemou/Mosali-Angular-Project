import { Component, inject, input, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { EmployeeInfoComponent } from '../../components/employee-info/employee-info.component';
import { Employee } from '../../core/models/employee.model';
import { EmployeeService } from '../../core/services/employee.service';
import { NavigationBackToolbarComponent } from '../shared/navigation-back-toolbar.component';

@Component({
  selector: 'app-detail-employee',
  imports: [NavigationBackToolbarComponent, EmployeeInfoComponent],
  templateUrl: './detail-employee.html',
  styleUrl: './detail-employee.scss',
})
export default class DetailEmployee implements OnInit {
  id = input('id');
  employee!: Employee;
  private es = inject(EmployeeService);
  private router = inject(Router);
  private title = inject(Title);

  ngOnInit(): void {
    console.log(Number(this.id()));
    this.employee = this.es.getEmployee(Number(this.id()))!;

    if (this.employee) {
      this.title.setTitle(`${this.employee.fullName.toUpperCase()} - Kazi`);
    } else {
      this.router.navigate(['/']);
    }
  }

  onEditEmployee(id: string, employee: Employee) {
    employee.id = id;
    this.router.navigate(['/add-employee'], {
      state: employee,
    });
  }

  onDeleteEmployee(id: string) {
    this.es.deleteEmployee(Number(id));
    this.router.navigate(['/']);
  }
}
