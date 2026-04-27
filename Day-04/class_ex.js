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
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var Employee = /** @class */ (function () {
    function Employee(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    Employee.prototype.display = function () {
        console.log("Employee ID: ".concat(this.id));
        console.log("Employee Name: ".concat(this.name));
        console.log("Employee Salary: ".concat(this.salary));
    };
    return Employee;
}());
var Developer = /** @class */ (function (_super) {
    __extends(Developer, _super);
    function Developer(id, name, salary, domain) {
        var _this = _super.call(this, id, name, salary) || this;
        _this.domain = domain;
        return _this;
    }
    Developer.prototype.display = function () {
        _super.prototype.display.call(this);
        console.log("Employee Domain: ".concat(this.domain));
    };
    return Developer;
}(Employee));
var obj1 = new Employee(13, 'Sam', 95000);
obj1.display();
var dev = new Developer(15, 'Nitin', 89000, '.net');
dev.display();
