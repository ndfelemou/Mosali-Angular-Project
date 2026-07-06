import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private storageKey = 'employees';

  constructor() {}

  addEmployee(employee: Employee): void {
    try {
      const employees = this.getEmployees();
      employees.push(employee);
      this.save(employees);
    } catch (error) {
      console.error('Erreur lors de la création de l’employé :', error);
      throw error;
    }
  }

  getEmployees(): Employee[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch (error) {
      return [];
    }
  }

  getEmployee(index: number): Employee | undefined {
    return this.getEmployees()[index];
  }

  editEmployee(index: number, employee: Employee) {
    try {
      const employees = this.getEmployees();
      employees[index] = employee;
      this.save(employees);
    } catch (error) {
      console.error('Erreur lors de la modification de l’employé :', error);
      throw error;
    }
  }

  deleteEmployee(index: number) {
    try {
      const employees = this.getEmployees();
      employees.splice(index, 1);
      this.save(employees);
    } catch (error) {
      console.error('Erreur lors de la suppression :', error);
      throw error;
    }
  }

  private save(employees: Employee[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }
}
