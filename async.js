
// ========================================================================================================
// reject
// ===========================================================================================================
function exmp1()
{
    return new Promise((reslove,reject)=>{
        setTimeout(()=>{
            console.log("task completed...");
            reject("failed");         
        },2000);
    });
}

async function run1()
{
  try
  {
    await exmp1();
    console.log("promise fulfilled");
  }
  catch(error)
  {
    console.log("promise unfulfilled");
    
  }
}
run1();