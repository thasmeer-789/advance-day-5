
// =================================================================================================================================
//  reslove
// =================================================================================================================================
function step1()
{
    return new Promise(
        (reslove,reject)=>{
            console.log("step 1 started");
            setTimeout(()=>{
                console.log("step 1 is successful")
                reslove();
            },4000);
        }
    );
}
function step2()
{
    return new Promise(
        (reslove,reject)=>{
            console.log("step 2 started");
            setTimeout(()=>{
                console.log("step 2 is successful");
                reslove();
            },3000)
    });

}
function step3()
{
       return new Promise(
        (reslove,reject)=>{
            console.log("step 3 started");
            setTimeout(()=>{
                console.log("step 3 is successful");
                reslove();
            },2000)
    });   
}
function step4()
{
     return new Promise(
        (reslove,reject)=>{
            console.log("step 4 started");
            setTimeout(()=>{
                console.log("step 4 is successful");
                reslove();
            },1000)
    });
}

// step1()
// .then(step2)
// .then(step3)
// .then(step4)
// .then(()=>{console.log("all steps successful");})
// .catch(()=>{console.log("promise failed");});


async function run()
{
    try
    {
   await step1();
   await step2();
   await step3();
   await step4();
   console.log("promise fulfill....");
    }
    catch(error)
    {
        console.log("failed");
        
    }
}

run();

// ===================================================================================================================================
// reject
// ===================================================================================================================================
function one()
{
    return new Promise(
        (reslove,reject)=>{
            console.log(" 1 started");
            setTimeout(()=>{
                console.log(" 1 is successful")
                reslove();
            },4000);
        }
    );
}
function two()
{
    return new Promise(
        (reslove,reject)=>{
            console.log(" 2 started");
            setTimeout(()=>{
                console.log(" 2 is successful");
                reslove();
            },3000)
    });

}
function three()
{
       return new Promise(
        (reslove,reject)=>{
            console.log(" 3 started");
            setTimeout(()=>{
                console.log(" 3 is successful");
                reject();
            },2000)
    });   
}
function four()
{
     return new Promise(
        (reslove,reject)=>{
            console.log("4 started");
            setTimeout(()=>{
                console.log(" 4 is successful");
                reslove();
            },1000)
    });
}

async function run1()
{
    try
    {
    await one();
    await two();
    await three();
    await four();
    }
    catch(error)
    {
        console.log("failed");
        
    }
}

run1();
