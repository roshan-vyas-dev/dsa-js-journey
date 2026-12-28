function countVowels(str){
  if(str.length===0){
    return 0;
  }
  let count=0;
  const vowels = "aeiouAEIOU"

  for(let i=0;i<str.length;i++){
    if(vowels.includes(str[i])){
      count++;

    }
  }

  return count;
}

console.log(countVowels(""));           // 0
console.log(countVowels("rhythm"));     // 0
console.log(countVowels("Education"));  // 5
console.log(countVowels("AEIOU"));      // 5
