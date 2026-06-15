import { LightningElement } from 'lwc';
import getStudents from '@salesforce/apex/StudentController.getStudents';

export default class StudentManager extends LightningElement {

    students;
    error;

    connectedCallback() {       // ← auto loads when component mounts
        this.loadStudents();
    }

    loadStudents() {
        getStudents()
            .then(result => {
                this.students = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error.body.message;
                this.students = undefined;
            });
    }
}