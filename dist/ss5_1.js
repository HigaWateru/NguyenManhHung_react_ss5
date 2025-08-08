"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
const v1 = new Vehicle("Corolla", 2025, "Toyota");
const v2 = new Vehicle("Vision", 2020, "Honda");
console.log(v1);
console.log(v2);
