let emp1 = {
    name: "Praved",
    age: 26
}

function salary(salary, age) {
    console.log("salary of " + this.name + " of " + age + " is " + salary);
}

Function.prototype.mybind = function (context = {}, ...args) {
    if (typeof (this) !== "function") {
        throw new Error(this + "cannot be bound as it's not callable");
    }

    context.fn = this;
    return function (...args1) {
        return context.fn(...args, ...args1);
    }
}

// salary.apply(emp1,[100000]);

let printSal = salary.mybind(emp1, 100000);
printSal(25);