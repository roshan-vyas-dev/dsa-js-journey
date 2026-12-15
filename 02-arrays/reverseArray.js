function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }
  return arr;
}

console.log(reverseArray([10, 20, 30, 40, 50]))
console.log(reverseArray([]));
console.log(reverseArray([42]));
console.log(reverseArray([1, 2, 3, 4]));
console.log(reverseArray([10, 20, 30, 40, 50]));
console.log(reverseArray([0, -5, 10, -20]));