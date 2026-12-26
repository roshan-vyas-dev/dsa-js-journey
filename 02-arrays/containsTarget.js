function containsTarget(arr, target){
  if(arr.length===0){
    return false;
  }

  for(let i=0;i<arr.length;i++){
    if(arr[i]===target){
      return true;
      
    }
  }

  return false;

}

console.log(containsTarget([10, 20, 30], 20)); // true
console.log(containsTarget([10, 20, 30], 99)); // false
console.log(containsTarget([], 10)); // false
console.log(containsTarget([1, "1"], 1)); // true
