// // console.log("hello riyaz this world is not real world so don't worry about it");
// // type a=Number;


// // const msg:a= 2;
// // console.log(msg)

// function functionCheck({name,age=0,address}:IUser){
   
//     console.log(myfn(age));
//    const {name:addressName,street,city}=address
//    console.log(addressName)
//    console.log(street)
// }
// functionCheck({
//     name:"ahamd",
//     age:30,
//     address:{
//         name:"new address",
//         street:"street 234",
//         city:"kolkata"
//         }
// })

// interface IUser{
//     name:string;
//     age?:number | string;
//     address:address;
   
// }

// type userWithoutName= Omit<IUser, "address"> & {a:string}

// const FASDF: userWithoutName = {
//     a:"test",
//     name: "test name",
//     // age: 30,

// }
// console.log(FASDF.name)


// function myfn(i:number | string){
//     return i;
// }

// interface address{
//     name:string;
//     street:string;
//     city:string;
// }