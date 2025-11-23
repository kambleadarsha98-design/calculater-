function add(){
    let input1=   document.getElementById("number1").value ; 
    let input2=   document.getElementById("number2").value ; 
    

    const num1 =   parseInt(input1);
    const num2 =   parseInt(input2);


    let result =  num1 +  num2 ; 

    document.getElementById("result").innerHTML= "The calculated sum is: " + result;

    console.log(result);
} 




function sub(){
    let input1=   document.getElementById("number1").value ; 
    let input2=   document.getElementById("number2").value ; 
    

    const num1 =   parseInt(input1);
    const num2 =   parseInt(input2);


    let result =  num1 - num2 ; 

    document.getElementById("result").innerHTML= "The calculated sum is: " + result;

    console.log(result);
}







function div(){
    let input1=   document.getElementById("number1").value ; 
    let input2=   document.getElementById("number2").value ; 
    

    const num1 =   parseInt(input1);
    const num2 =   parseInt(input2);


    let result =  num1 / num2 ; 

    document.getElementById("result").innerHTML= "The calculated sum is: " + result;

    console.log(result);
}





function mul(){
    let input1=   document.getElementById("number1").value ; 
    let input2=   document.getElementById("number2").value ; 
    

    const num1 =   parseInt(input1);
    const num2 =   parseInt(input2);


    let result =  num1 * num2 ; 

    document.getElementById("result").innerHTML= "The calculated sum is: " + result;

    console.log(result);
}