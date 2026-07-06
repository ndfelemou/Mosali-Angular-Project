import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Employee } from '../../../core/models/employee.model';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.scss',
})
export class ReactiveFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private es = inject(EmployeeService);
  private router = inject(Router);

  employeeForm = this.fb.nonNullable.group({
    // Identity
    fullName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: [
      '',
      [
        Validators.required,
        Validators.minLength(9),
        Validators.maxLength(12),
        Validators.pattern(/^\d+$/),
      ],
    ],
    sexe: ['', [Validators.required]],

    // Address
    address: this.fb.nonNullable.group({
      street: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: [''],
      country: ['', [Validators.required]],
    }),

    // Hobbies
    hobbies: this.fb.nonNullable.array([this.fb.nonNullable.control('', [Validators.required])]),
  });

  ngOnInit(): void {
    if (history.state.fullName) {
      const employee = history.state as Employee;
      this.employeeForm.patchValue(employee);
      this.removeHobbyForm(0);
      employee.hobbies.forEach((hobby) => {
        const formControl = this.fb.nonNullable.control(hobby);
        this.employeeForm.controls.hobbies.push(formControl);
      });
    }
  }

  // Add Hobby
  addHobbyForm() {
    const formControl = this.fb.nonNullable.control('');
    this.employeeForm.controls.hobbies.push(formControl);
  }

  // Remove Hobby
  removeHobbyForm(index: number) {
    this.employeeForm.controls.hobbies.removeAt(index);
  }

  // Submitting form
  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    } else {
      const employee: Employee = { ...this.employeeForm.getRawValue() };
      if (history.state.id) {
        const index = Number(history.state.id);
        this.es.editEmployee(index, employee);
      } else {
        this.es.addEmployee(employee);
      }
      this.router.navigate(['/']);
    }
  }
}
