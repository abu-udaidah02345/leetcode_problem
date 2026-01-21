function isPalindrome(n) {
  let left = 0;

  let right = n.length - 1;
  while (left < right) {
    if (n[left] !== n[right]) {
      return false;
    }

    right--;
    left++;
  }
  return true;
}

console.log(isPalindrome("pannap"));
