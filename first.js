// var a=45;
// let b=80;
// console.log(a);
// console.log(b)




// let a= 56;
// console.log(a)
// a=67;
// console.log(a)


// let a=56


// post increment variable ki value ko pehle print karega then memory me value update karega 

// console.log(a++);
// console.log(a)



// pre increment variable ki value ko update karega then value ko update karega 


// console.log(++a);
// console.log(a);

                    //    COMPARISON OPERATOR



// let a= 67;
// let b=67;
// console.log(a==b);
//  console.log(a>b);
// console.log(a>=b);
// console.log(a<=b);
// console.log(a!=b);


//  let a= "67";
//  let b=67;
//  console.log(a===b);

//    notes- ==double equals sirf value check karta h bo data ka type check nhi karta h
// === triple equals value ke sath value ka datatype bhi check karta h

//  let a= "67";
//  let b=67;
//  console.log(a!==b);

//  notes
 // !=: sirf value ke according result dega useDebugvalue
//  !==: value ke sath value ke data type ko compare karte hue result print karega 



//  let a=29;
//  console.log(a+=10);
// console.log(a/=2);
// let a=10;
// console.log(a*=50);

// let a=45;
// console.log(a>=67||a===45);
// console.log(a>=67&&a===45);
// console.log(!(a>=67 && a===45));
// console.log(a>=67 && a===45 || a<=67);


        //    #condition operator #


// syntax-----

// if(condition){
        // code;
    //  }    
//       else {
//       your code;
//      }         

// let a=67;
// if(a>56){
        // console.log("kya likh du ?"); 
// }else {
        // console.log("kuch bhi nhi !");
// }

// if(a<56){
        // console.log("kya likh du ?");
        
// }else {
        // console.log("kuch bhi nhi !");
// }

// if(a<56){
        // console.log("kya likh du ?");
        
// }else if(a===67){
        // console.log("sir aap kyu ese hai")
// }

// else {
        // console.log("kuch bhi nhi !")
// }


// bina if ke koi bhi else statements nhi chala skta ya nhi likh sakte 
// laikin bina else ke aap if wali statements likh skte ho 

// let abc=39;
// if(abc<=9)
        //  console.log("hello");
        //    console.log("hello2");
        //      console.log("hello3");


        // agar jis mai i/c ko koi bhi case ki value true mil gai or usko break 
        // keyword nhi mila to wo uss case ke niche jitne bhi case statement hai wo 
        // true smjh kar sare value ko execute kar dega
        
        

        // agar aapne 2  true condition banaya or dono same hi condition to i/c sirf pehli
        // wali line  ko execute karke terminate ho jayega

        // let abc =39;
        // if(abc >9){
                // console.log("hello");
                
        // }
        // else if(abc >=9){
                // console.log("hello2")
        // }




// for (let kuchbhi=1; kuchbhi<=10;kuchbhi++){
        // console.log(kuchbhi);
        
// }
//  for (i=1 ;i=i<=10; i++){
        // console.log(i*2);
        
//  }


                //        # While Loop #

                // jab hame pta na ho ki user kabse start karega or kab khatam karega tab ham while loop ka use karenge 

//  while(condition){
        // Code;
        // i++;

//  }


// let i=0;
// let  userResult = Number(prompt("enter num for a:"));

// while(i<=userResult){
        // console.log("heeee");
        // i++;
        
// }
//  poora while loop 'i' pe depend karega ki loop kab false hoga 
//    'i' jab tak true rahega while loop tab tak chalega


        //         # Do while #

//         let i=0;

//    do  {
//             console.log("hm garib hai gaddar mhi hai bhaiya ")
//                  i++;
//         }
//         while(i<=10);

//  do while loop mai i/c code ko sabse pehle print karega bina condition check kiye 
//     or code do ke andar wala print hoga 


// agar code one print ho jaye to while loop work karega 
// while loop tab tak chalega ,jab tak 'i' false na ho jaye 

//         Question for tricky in for loop 


//  let i=0;
// for ( i=0;i<=10;i++){
//         console.log(i);
        
// }

// let s=0;

// for (i=1; i<=10;i++){
//         s=s+i
//         // console.log(s);
        
// // }
// let i=0;
// for ( i=10;i>=1;i--){
//         console.log(i);
        
// }


// 

// let a= 56.8;
// // console.log(a);

// // let data =Math floor(a);
// // Math.floor(a)
// let random = Math.floor(Math.random()*101);

// console.log(random);


// let boyName = prompt("enter boys name");
// let girlName = prompt("enter girl name")

// let loverPercentage= Math.floor(Math.random()*101);

// console.log("Love calculator ✌️");
// console.log("Percentage :" , loverPercentage +"%");


// if(loverPercentage >=80){
//         console.log("true love ❤️");

// }else if(loverPercentage >=60){
//           console.log("made for each other ✌️ ");
// }
// else if(loverPercentage >=40){
//           console.log("best friend 😅");}

//           else if(loverPercentage >=20){
//           console.log("breakup done ");}

//           else{
//                 console.log("jinda hi mat rho")
//           }

let studentName = prompt("Enter student name");

let marks = Number(prompt("Enter your marks"));

console.log("Student Name:", studentName);
console.log("Your Marks:", marks);

if(marks >= 90){
    console.log("Grade A+ 🌟");
}
else if(marks >= 80){
    console.log("Grade A");
}
else if(marks >= 70){
    console.log("Grade B");
}
else if(marks >= 60){
    console.log("Grade C");
}
else if(marks >= 40){
    console.log("Grade D");
}
else{
    console.log("Fail");
}