export function capitChar(string){
    return string.at(0).toUpperCase() + string.substring(1);
}
export function reverseStr(string){
    return string.split("").reverse().join("");
}
export class Calculator{
    constructor(){
        
    }
    add(num1,num2){
        return num1+num2;
    }
    divide(num1,num2){
        return num1/num2;
    }
    subtract(num1,num2){
        return num1-num2;
    }
    multiply(num1,num2){
        return num1*num2;
    }
}
export function ceaserCipher(string,shiftNum){
   const alphabet = "abcdefghijklmnopqrstuvwxyz";
   let alphabetArr = alphabet.split("");
   let splited = string.split("");
   let final='';
   splited.forEach(element => {
    if(alphabetArr.includes(element)){
       let initIn = alphabetArr.findIndex((x)=> x == element);
       if(initIn >= (alphabetArr.length -shiftNum)){
         let newIndex =initIn+shiftNum-alphabetArr.length;
         final+=alphabetArr[newIndex];
        }else{
       final+=alphabetArr[initIn+shiftNum];
        }
    }
    else if(alphabetArr.includes(element.toLowerCase())){
        let initIn = alphabetArr.findIndex((x)=> x == element.toLowerCase());
       final+= (alphabetArr[initIn+shiftNum]).toUpperCase();
    }
    else{ 
        final+= element;
    }
   });
   return final
}
export function analyzeArr(arr){
return{
    average: (arr.reduce((current,previous)=> current+previous,0))/(arr.length),
    length: arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr)
}
}