 
// // //  fetch("https://catfact.ninja/fact")
// // //  .then((res) => res.json())
// // //  .then(txt => {console.log(txt)})
// // //  .catch(() =>console.log("api failed"));


// // //   async function  getCatFact()
// // //  {
// // //   const data = await fetch("https://catfact.ninja/fact");
// // //   const txt = await data.json();
// // //    console.log(txt);
   
// // //  }
// // //  getCatFact();

// // // multiple then

// // // fetch("https://catfact.ninja/fact")
// // // .then(res => res.json())
// // // // .then(data => console.log(data));


// // // // single then

// // // fetch("https://catfact.ninja/fact")
// // // .then(async res => {
// // //     const data = await res.json();
// // //     console.log(data.fact);
    
// // // })
// // // .catch(()=> console.log("api failed"))




// // fetch("https://official-joke-api.appspot.com/random_joke")
// // .then(async res => {
// //     let joke = await res.json();
// //     console.log(joke);
// // })
// // .catch(() => console.log("API failed"));


// fetch("https://fakestoreapi.com/products")
// .then(async res =>{
//     let products= await res.json();
// let price=products.map(value => value.price);
// let highPrice = price.filter(value=> value > 669);
// let sum = price.reduce((a,b)=>a+b);
// console.log(price[0]);
// console.log(highPrice);
// console.log(sum);

// })
// .catch(() => console.log("failed"));

// fetch("https://fakestoreapi.com/products")
// .then( async res => {
//     let products = await res.json();
//     let price = products.map(value => value.price);
//     let title = products.map(value => value.title)
//     let highest =Math.max(...price);
//     let arr = products.map( value => value.title);
//     let average = price.reduce((a,b)=>a+b,0)/price.length;
//     let category = products.map(value => value.category);
//     let uniqueCategory = [...new Set(category)];
//     let some = products.some(value => value.price < 20);
//     let f200 = products.findIndex(value => value.price >= 200)


//      console.log("1 count : ",products.length);
//      console.log("2 first price",price[0]);
//      console.log("3 random :",title[6]);
//      console.log("4 highest one",highest);
//      console.log("5 array",arr[0]);
//      console.log("6 average",average);
//      console.log(uniqueCategory);
//      console.log(some);
//      console.log(f200);
// })
// // .catch(()=>console.log("failed"));

// fetch("https://catfact.ninja/fact")
// .then(async res=>{
//     let data = await res.json();
//     console.log(data);
// })
// .catch(()=>{console.log("failed")});



// fetch("https://catfact.ninja/fact")
// .then((res)=>res.json())
// .then((data)=>console.log(data))
// .catch(()=>{console.log("failed")})

