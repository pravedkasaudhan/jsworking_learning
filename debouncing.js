// console.log("hello");
// let arr=[1,2,3,{}];
// let xyz=arr.map(a=>{})
// let x=arr.filter(a=>{a});

// console.log("after map",arr.map)
// console.log("after map",arr.map(a=>{}))
// console.log("after map",arr.map(a=>{a}))
// console.log("after map",arr.map(a=>a))
// console.log("after map",arr.map(a=>({})))
// console.log("after map",arr.map(a=>({a})))

// console.log("after filter",x);
// console.log("after map",arr.filter)
// console.log("after map",arr.filter(a=>{}))
// console.log("after map",arr.filter(a=>{a}))
// console.log("after map",arr.filter(a=>a))
// console.log("after map",arr.filter(a=>({})))
// console.log("after map",arr.filter(a=>({a})))

// console.log({});

const getinfo=()=>{
    console.log("receive");
}

const getDocument=(action,time)=>{
    let timer;
    return function(){
        let context=this;
        clearTimeout(timer);
        timer=setTimeout(() => {
            action.apply(context);
        }, time);
    }
}
const onPress=getDocument(getinfo,1000);
console.log(onPress);