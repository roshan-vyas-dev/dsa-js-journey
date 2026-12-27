function findIndex(arr, target){
  for(let i=0;i<arr.length;i++){
    if(arr[i]===target){
      return i;
    }
  }

  return -1;
}

console.log(findIndex([10, 20, 30, 20], 20)); // 1
console.log(findIndex([10, 20, 30], 99)); // -1
console.log(findIndex([], 10)); // -1
console.log(findIndex([1, "1"], "1")); // 1
