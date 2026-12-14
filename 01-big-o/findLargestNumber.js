function findLargestNumber(arr) {
  if(arr.length===0){
    return null;
  }
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

console.log(findLargestNumber([4, 9, 2, 7, 5]));
console.log(findLargestNumber([]))