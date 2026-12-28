function reverseString(str) {
  if(str.length===0){
    return "";
  }

  let reversed ="";

  for(let i=str.length-1;i>=0;i--){
    reversed+=str[i]

  }

  return reversed;

}

console.log(reverseString(""));        // ""
console.log(reverseString("abc"));     // "cba"
console.log(reverseString("a"));       // "a"
console.log(reverseString("racecar")); // "racecar"
