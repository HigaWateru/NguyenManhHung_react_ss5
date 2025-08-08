class CVehicle {
    readonly id: string
    public name: string
    protected year: number
    private company: string

    constructor(id: string, name: string, year: number, company: string){
        this.id = id
        this.name = name
        this.year = year
        this.company = company
    }
}

const veh1 = new CVehicle("t1", "Corolla", 2025, "Toyota")
console.log(veh1)