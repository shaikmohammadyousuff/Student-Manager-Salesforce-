public with sharing class studentController {

    @AuraEnabled(cacheable=true)
    public static List<Student__c> getStudents() {
        return [
            SELECT Id, Name, Email__c, Phone__c
            FROM Student__c
        ];
    }

}