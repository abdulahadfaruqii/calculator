function doMath(operator){
let int1 =Number(document.getElementById('numb1').value)
let int2 = Number(document.getElementById('numb2').value)
let result;
console.log('int1',int1)
console.log('int2',int2)

if(operator ==='+'){
    result=int1+int2
    console.log('sum',result)
} else if(operator==='-'){
    result= int1-int2;
console.log('subtract',result)    
}
else if(operator==='*'){
    result=int1*int2
    console.log('mutliply',result)
}
else if(operator==='/'){
    result=int1/int2
    console.log('diveide',result)
}

let x = 8 ;
x=x+3;
console.log('x',x)

let y=3;
y*=4;

let age = 20
console.log('===age',age==='20')
console.log('check ',age!==20)

}