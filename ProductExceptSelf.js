let num = [1, 2, 3, 4];

function productExceptSelf(nums) {
  let result = new Array(nums.length);

  let left = 1;

  for (let i = 0; i < nums.length; i++) {
    console.log(left);
    result[i] = left;
    left = left * nums[i];
  }

  let right = 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    console.log(right);
    result[i] = result[i] * right;
    right = right * nums[i];
  }

  console.log(result);
}

productExceptSelf(num);
