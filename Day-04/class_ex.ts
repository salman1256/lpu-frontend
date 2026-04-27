





// class Employee
// {
//     id:number;
//     name:string;
//     salary:number;
//     constructor(id:number,name:string,salary:number)
//     {
//         this.id=id;
//         this.name=name;
//         this.salary=salary;

//     }
//     display():void{
//         console.log(`Employee ID: ${this.id}`);
//         console.log(`Employee Name: ${this.name}`);
//         console.log(`Employee Salary: ${this.salary}`);
//     }
// }
//  const obj1=new Employee(13,'Sam',95000);
//  obj1.display();
//  const obj2=new Employee(15,'Nitin',89000);
//  obj2.display();


class Employee
{
    id:number;
    name:string;
    salary:number;
    constructor(id:number,name:string,salary:number)
    {
        this.id=id;
        this.name=name;
        this.salary=salary;

    }
    display():void{
        console.log(`Employee ID: ${this.id}`);
        console.log(`Employee Name: ${this.name}`);
        console.log(`Employee Salary: ${this.salary}`);
    }
}
class Developer extends Employee
{
    domain:string;
    constructor(id:number,name:string,salary:number,domain:string)
    {
        super(id,name,salary);
        this.domain=domain;

    }
     display():void{
        super.display();
        console.log(`Employee Domain: ${this.domain}`);
     }

}
 const obj1=new Employee(13,'Sam',95000);
 obj1.display();
 const dev=new Developer(15,'Nitin',89000,'.net');
 dev.display();