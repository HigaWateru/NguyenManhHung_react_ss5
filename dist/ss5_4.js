"use strict";
class CVehicle {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
const veh1 = new CVehicle("t1", "Corolla", 2025, "Toyota");
console.log(veh1);
