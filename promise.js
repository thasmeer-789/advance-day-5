// function loadDashBoard(id,callback)
// {
//     let error;  
//     setTimeout(()=>{
//         if(error)
//             {
//                 return callback(error);
//             }
//         console.log("fetching user data...");
       
//               setTimeout(()=>{
//                   if(error)
//             {
//                 return callback(error);
//             }
//                     console.log("fetching user frindList...");   
         
//                     setTimeout(()=>{
//                           if(error)
//             {
//                 return callback(error);
//             }
//                           console.log("fetching user post...");  
        
//                   setTimeout(()=>{
//                       if(error)
//             {
//                 return callback(error);
//             }
//                         console.log("fetching user comments...");   

//            },2000)
        
//          },2000);

//        },2000);

//     },2000);

// };
// function errorHandler(error)
// {
//     console.log("error has occured");  
// };

// loadDashBoard(101,errorHandler);

let prm = new Promise((reject,reslove)=>{
 console.log("hi am here");
 reject({id:"34",name:"thasmeer"});
});



prm.catch((result)=>{
      console.log(result);
      
})
.then((result)=>{
      console.log(result);
      
})



let prm1 = new Promise((reslove)=>{
 console.log("hi am here");
 reslove("success");
});

console.log(prm1);


let prm2 = new Promise((reslove,reject)=>{
 console.log("hi am here");
 reslove("success");
 reject("failed")

});

console.log(prm2);




