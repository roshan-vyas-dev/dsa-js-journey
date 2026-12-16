function moveZeroes(arr) {
  let writeIndex = 0;

  for (let readIndex = 0; readIndex < arr.length; readIndex++) {
    if (arr[readIndex] !== 0) {
      arr[writeIndex] = arr[readIndex];
      writeIndex++;
    }
  }

  for (let i = writeIndex; i < arr.length; i++) {
    arr[i] = 0;
  }

  return arr;
}

console.log(moveZeroes([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]
console.log(moveZeroes([])); // []
console.log(moveZeroes([0])); // [0]
console.log(moveZeroes([0, 0, 0])); // [0, 0, 0]
console.log(moveZeroes([1, 2, 3])); // [1, 2, 3]
console.log(moveZeroes([0, 0, 5, -2, 0, 9])); // [5, -2, 9, 0, 0, 0]
