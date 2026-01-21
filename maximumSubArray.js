let nums = [-2, 1, -3, 4, -1, 2, 1];

var maxSubArray = function (nums) {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    // decide: keep old sum or start new
    currentSum = Math.max(nums[i], currentSum + nums[i]);

    // update maximum
    maxSum = Math.max(maxSum, currentSum);
  }

  console.log(maxSum);
};

maxSubArray(nums);
