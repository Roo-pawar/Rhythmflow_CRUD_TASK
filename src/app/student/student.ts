import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class StudentComponent {

  students: any[] = [];
  student: any = this.getEmptyStudent();
  // cities = ['Mumbai', 'Pune', 'Delhi'];

  editIndex: number | null = null;

  // Create empty student object
  getEmptyStudent() {
    return {
      student_name: '',
      city: '',
      address: '',
      birth_date: '',
      is_active: false
    };
  }

  submit() {

    if (this.editIndex !== null) {
      // Update existing student
      this.students[this.editIndex] = { ...this.student };
      this.editIndex = null;
    } else {
      // Add new student
      this.students.push({ ...this.student });
    }

    this.reset();
  }

  edit(data: any, index: number) {
    this.student = { ...data };
    this.editIndex = index;
  }

  delete(index: number) {
    this.students.splice(index, 1);
    this.reset();
  }

  reset() {
    this.student = this.getEmptyStudent();
    this.editIndex = null;
  }
}
