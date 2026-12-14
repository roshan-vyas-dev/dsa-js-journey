function findMinAndMax(arr) {
  if (arr.length === 0) {
    return null;
  }

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }

    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return { min, max };
}


console.log(findMinAndMax([12, 4, 25, 1, 19])); // { min: 1, max: 25 }
console.log(findMinAndMax([])); // null
console.log(findMinAndMax([45])); // { min: 45, max: 45 }
 
