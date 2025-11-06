// ================================================================================
// reslove
// =======================================================================================

function exmp()
{
    return new Promise((reslove,reject)=>{
        setTimeout(()=>{
            console.log("task completed...");
            reslove();         
        },2000);
    });
}

async function run()
{
    await exmp();
    console.log("promise fulfilled");
    
}
run();