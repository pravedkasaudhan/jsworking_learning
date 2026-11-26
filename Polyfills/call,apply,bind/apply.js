let emp1 = {
    name: "Praved",
    age: 26
}

function salary(salary) {
    console.log("salary of " + this.name + " is " + salary);
}

Function.prototype.myapply = function (context = {}, argsArr = []) {
    if (typeof (this) !== "function") {
        throw new Error("not a function");
    }
    if(!Array.isArray(argsArr)){
        throw new TypeError("create the array");
    }

    context.fn = this;
    context.fn(...args);
}

// salary.apply(emp1,[100000]);
salary.myapply(emp1, [100000]);