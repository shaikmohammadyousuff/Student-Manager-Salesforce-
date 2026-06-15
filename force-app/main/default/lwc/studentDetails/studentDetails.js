import { LightningElement, wire } from 'lwc';
import getStudents from '@salesforce/apex/StudentController.getStudents';

export default class StudentList extends LightningElement {

    students;
    error;

    @wire(getStudents)
    wiredStudents({ data, error }) {
        if (data) {
            this.students = data;
            this.error = undefined;
        } else if (error) {
            this.error = error.body.message;
            this.students = undefined;
        }
    }
}