import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.scss',
})
export class ReactiveFormComponent {
  private fb: FormBuilder = inject(FormBuilder);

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
    }

    const employee: Employee = { ...this.employeeForm.getRawValue() };
    console.log("employee:", employee);
  }
}
