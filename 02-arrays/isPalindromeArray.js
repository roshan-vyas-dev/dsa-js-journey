function isPalindromeArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while(left<right){
    if(arr[left]!==arr[right]){
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindromeArray([1, 2, 3, 2, 1])); // true
console.log(isPalindromeArray([10, 20, 20, 10])); // true
console.log(isPalindromeArray([1, 2, 3, 4])); // false
console.log(isPalindromeArray([])); // true
console.log(isPalindromeArray([99])); // true