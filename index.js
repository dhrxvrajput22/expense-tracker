window.onload = function(){
    document.querySelectorAll("input").forEach((e)=>{
        e.value = "";
    })
}



const inputs = document.querySelectorAll("input");

    inputs.forEach(function (inp) {

        inp.addEventListener("input", function () {

            if (!inp.checkValidity()) {
                
                inp.style.border = "3px solid red";
            } else {
                inp.style.border = "3px solid green";
            }

        });

    });
    
//const food = document.getElementById("food");
//let money;
// let foodmoney;
// let travelmoney;
// let rentmoney;
// let omoney;
let expenditure =0;

const btn = document.getElementById("btnin");
const form = document.getElementById("expense-form");
const income = document.getElementById("income");
const result = document.getElementById("result");

// function expend(expenditure , income){
//     if(expenditure>income){
//         return false;
//     }
//     else{
//         document.get
//     }
// }






btn.addEventListener("click",function(event){
    event.preventDefault();
    //let allvalid = true;
    document.querySelectorAll("input").forEach((e)=>{
    if(form.checkValidity()){
        console.log("All valid");
    }
    else{
        console.log("Not all things are valid")
    }
  })
   document.querySelectorAll(".expenses").forEach((e)=>{
         expenditure += Number(e.value);
   })
   if(expenditure>income.value){
     alert("your expenditure can't be greater than income")
   }
   else{
   balance(income.value , expenditure);
   }
})


function balance(income , expenditure){
   result.innerHTML = `Balance : ${income - expenditure} <br> <br> Expenditure : ${expenditure}`
}

