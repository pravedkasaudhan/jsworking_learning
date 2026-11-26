let emp1={
    name:"Praved",
    age:26
}

function salary(salary){
    console.log("salary of "+this.name+" is "+salary);
}

Function.prototype.mycall=function(context={},...args){
    if(typeof(this)!=="function"){
        throw new Error("not a function"); 
    }
    context.fn=this;
    context.fn(...args);
}

// salary.call(emp1,100000);
salary.mycall(emp1,100000);