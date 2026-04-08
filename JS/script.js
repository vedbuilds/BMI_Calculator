console.log("Test");
let height = 0;
let weight = 0;
let result = "Please press calculate"
console.log(result);
let calculation = 0;
let infinty = 1/Math.pow(0,2)
console.log(infinty);

function calculateBMI(height, weight){
   BMI = weight / Math.pow(height, 2);
   return BMI 
};

function calculate(){
    
    
    
        height= document.querySelector("input#height").value/100;
        weight= document.querySelector("input#weight").value;   
        console.log(height,weight)
        calculation =parseFloat(calculateBMI(height, weight).toFixed(1));
        console.log(calculation);
        
        if (calculation <= 18.4){
            result= "Underweight";
            console.log(result);
    
        }else if (calculation <= 24.9){
            result= "Normal";
            console.log(result);
    
        }else if(calculation< 39.9){
            result= "Overweight";
            console.log(result)

        }else if(calculation >= 40){
    
            result= "Obese";
            console.log(result);
        }else{
            result= "Error";
            console.log(result);
        }
        document.querySelector("p#BMI").innerHTML = "BMI = "+calculation;
        document.querySelector("p#result").innerHTML = "Result = "+result;
    

    document.querySelector("p#result").innerHTML = result;    
    
    
}
//Execution of the function
document.querySelector("button#button").addEventListener("click",function(){
    calculate()
});

document.addEventListener("keydown",function(event){
    console.log(event);
    if(event.key =="Enter"){
        calculate()
    }
    
    cal
});

// The End for the JavaScript code

