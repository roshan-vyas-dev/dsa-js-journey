function countOccurrences(arr, target){
  if(arr.length===0){
    return 0;
  }

  let count=0;

  for(let i=0;i<arr.length;i++){
    if(target===arr[i]){
      count++;

    }
  }

  return count;
}


console.log(countOccurrences([1, 2, 2, 3, 2], 2)); // 3
console.log(countOccurrences([1, 2, 3], 5)); // 0
console.log(countOccurrences([], 1)); // 0
console.log(countOccurrences([1, "1", 1], 1)); // 2
