function findMin(arr) {
  if (arr.length === 0) {
    return null;
  }

  let min=arr[0];

  for(let i=1;i<arr.length;i++){
    if(arr[i]<min){
      min=arr[i]
    }
  }

  return min;
}



console.log(findMin([10, 3, -50, 2])); // -50
console.log(findMin([])); // null
