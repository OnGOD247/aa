 let price = 10000;
 let discount = 2000;
 let finalprice = price - discount;
 console.log(price - discount)

 let score = 90
 if (score =>70){
     console.log("grade: A")
 }else if(score => 70){
     console.log("grade: B")
 }else if(score => 50){
     console.log("grade: C")
 }else{
     console.log("fail")
 }
 let day = "monday";
 switch (day){
     case "monday": console.log("New week, fresh start!"); break;
     case "friday": console.log("Almost the weekend!"); break;
     case "saturday":
     case "Sunday": console.log("It is th weekend!"); break;
     default: console.log("keep going, mid week grind!");
 }