

Array.prototype.customReducer=function(callback,initialValue){

    var accumulator=initialValue;

    for(let index=0;index<this.length;index++){
        console.log(accumulator,this[index]);
        accumulator=accumulator?callback(accumulator,this[index],index,this):this[index];
        // console.log(accumulator,this[index]);
    }
    return accumulator;
}




let arr=[1,2,3,4,5];
// let sum=arr.reduce((acc,curr)=>{
// acc+=curr;
// return acc;
// },0);
// console.log(sum);
console.log("customPolyfill of Reduce ", arr.customReducer((acc,curr)=>{
return acc+curr;
},0) )