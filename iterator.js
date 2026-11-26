
console.log("iterator");
let array=[100,200,300];
console.log(array);

// genreic iterator present in properties of array object
// const arrayItr=array[Symbol.iterator]();


//custom iterator created by developer
const arrIterator=function(array){
    let index=0;
    return{
        next:function(){
            if(index<array.length){
                return{
                    value:array[index++],
                    done:false
                }
            }
            else{
                return{
                    done:true
                }
            }
        }
    }
}

const arrayItr=arrIterator(array);
console.log(arrayItr);
console.log(arrayItr.next());
console.log(arrayItr.next());
console.log(arrayItr.next());
console.log(arrayItr.next());
console.log(arrayItr.next());
