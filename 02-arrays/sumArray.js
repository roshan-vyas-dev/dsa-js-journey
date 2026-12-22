function sumArray(arr) {
  if (arr.length === 0) {
    return 0;
  }

  let sum =0;
  for(let i=0;i<arr.length;i++){
    sum+=arr[i];
  }

  return sum;

}

console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([-5, 5, 10])); // 10
console.log(sumArray([])); // 0
