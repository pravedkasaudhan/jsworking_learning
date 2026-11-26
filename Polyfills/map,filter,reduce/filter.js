const arr=[1,2,3,4,5,6,7,8,9,10];

Array.prototype.filter= function (callback){

    const resultArr=[];
    for(let index=0;index<this.length;index++){
        if(callback(this[index],index,this))
        resultArr.push(this[index]);
    }
    return resultArr;
}

console.log(arr);
console.log(arr.filter((ele)=>(ele%3==0)));