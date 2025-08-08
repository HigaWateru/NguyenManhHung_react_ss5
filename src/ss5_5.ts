class Rectangle {
    private width: number
    private height: number
    
    constructor(width: number, height: number) {
        this.width = width
        this.height = height
    }

    public getWidth(): number {
        return this.width
    }
    public setWidth(width: number): void {
        if(width > 0) this.width = width
        else console.log("Chiều rộng phải lớn hơn 0")
    }
    public getHeight(): number {
        return this.height
    }
    public setHeight(height: number): void {
        if(height > 0) this.height = height
        else console.log("Chiều dài phải lớn hơn 0")
    }
    public getArea(): number {
        return this.width * this.height
    }
    public CV(): number {
        return (this.width + this.height) * 2
    }
}
const printRec = (): void => {
    console.log(`Chiều dài: ${rectangle.getHeight()}`)
    console.log(`Chiều rộng: ${rectangle.getWidth()}`)
    console.log(`Chu vi: ${rectangle.CV()}`)
    console.log(`Diện tích: ${rectangle.getArea()}`)
}

const rectangle = new Rectangle(8, 10)
printRec()
console.log("----------------------")
rectangle.setHeight(5)
rectangle.setWidth(30)
printRec()