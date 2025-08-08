"use strict";
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        if (width > 0)
            this.width = width;
        else
            console.log("Chiều rộng phải lớn hơn 0");
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        if (height > 0)
            this.height = height;
        else
            console.log("Chiều dài phải lớn hơn 0");
    }
    getArea() {
        return this.width * this.height;
    }
    CV() {
        return (this.width + this.height) * 2;
    }
}
const printRec = () => {
    console.log(`Chiều dài: ${rectangle.getHeight()}`);
    console.log(`Chiều rộng: ${rectangle.getWidth()}`);
    console.log(`Chu vi: ${rectangle.CV()}`);
    console.log(`Diện tích: ${rectangle.getArea()}`);
};
const rectangle = new Rectangle(8, 10);
printRec();
console.log("----------------------");
rectangle.setHeight(5);
rectangle.setWidth(30);
printRec();
