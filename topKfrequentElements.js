var topKFrequent = function (nums, k) {
  let count = {};

  for (let num of nums) {
    count[num] = (count[num] || 0) + 1;
  }

  let keys = Object.keys(count);

  keys.sort((a, b) => count[b] - count[a]);

  let result = [];

  for (let i = 0; i < k; i++) {
    result.push(Number(keys[i]));
  }

  return result;
};

let nums = [1, 1, 1, 2, 2, 3, 5, 5, 5, 5],
  k = 2;

console.log(topKFrequent(nums, k));
