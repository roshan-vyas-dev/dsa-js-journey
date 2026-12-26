function averageArray(arr){
  if(arr.length===0){
    return 0;
  }
  let sum=0;
  for(let i=0;i<arr.length;i++){
    sum+=arr[i]
  }

  let average =  sum/arr.length

  return average;
}

console.log(averageArray([10, 20, 30])); // 20
console.log(averageArray([5, 10])); // 7.5
console.log(averageArray([])); // 0
