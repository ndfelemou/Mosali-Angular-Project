import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.scss',
})
export class ReactiveFormComponent {
  private fb: FormBuilder = inject(FormBuilder);

  employeeForm = this.fb.group({
    // Identity
    fullName: [''],
    email: [''],
    phone: [''],
    sexe: [''],

    // Address
    address: this.fb.group({
      street: [''],
      city: [''],
      state: [''],
      country: [''],
    }),

    // Hobbies
    hobbies: this.fb.array([this.fb.control('')]),
  });

  // Add Hobby
  addHobbyForm() {
    const formControl = this.fb.control('');
    this.employeeForm.controls.hobbies.push(formControl);
  }

  // Remove Hobby
  removeHobbyForm(index: number) {
    this.employeeForm.controls.hobbies.removeAt(index);
  }

  // Submitting form
  onSubmit() {
    console.log('Form value : ', this.employeeForm.value);
  }
}
