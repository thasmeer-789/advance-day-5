let prm=new Promise((reslove,reject)=>{
console.log("water started to boil");
setTimeout(()=>{
    console.log("water is boiled");
    reslove();
},2000);

});

prm.then(()=>{
    console.log("promise fulfilled");
    
})
.catch(()=>{
    console.log("promise unfulfilled");
    
})


setTimeout(()=>{
    console.log("maybe macro task...");
    
},4000);