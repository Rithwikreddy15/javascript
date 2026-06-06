class Animal {
    speak() {
        console.log("Animal sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog barks");
    }
}

let obj = new Dog();
obj.speak(); // Dog barks
