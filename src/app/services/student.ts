import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://127.0.0.1:8000/api/students/';

  constructor(private http: HttpClient) {}

  getStudents() {
    return this.http.get(this.apiUrl);
  }

  addStudent(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  updateStudent(id: number, data: any) {
    return this.http.put(this.apiUrl + id + '/', data);
  }

  deleteStudent(id: number) {
    return this.http.delete(this.apiUrl + id + '/');
  }
}

