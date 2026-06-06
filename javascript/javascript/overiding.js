class Parent {
    show() {
        console.log("Parent method");
    }
}

class Child extends Parent {
    show() {
        console.log("Child method");
    }
}

let c = new Child();
c.show(); // Child method