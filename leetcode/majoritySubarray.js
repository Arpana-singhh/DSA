// Brute Force solution
// var maxSubArray = function(nums) {
//     let maxSum = -Infinity;
//     let sum = 0;

//     for(let i = 0 ; i < nums.length ; i++){
//         sum = nums[i]
//         if (sum > maxSum) {
//             maxSum = sum;
//         }

//         for (let j = i + 1 ; j < nums.length ; j++){
//             sum = sum + nums [j]
//             if (sum >maxSum){
//                 maxSum = sum ;
//             }
//         }
//     }

//     return maxSum;
    
// };

// let nums = [1];
// console.log(maxSubArray(nums))


// Kadane's Algorithm code
var maxSubArray = function(nums) {
    let currentSum = nums[0];
    let maxSum = nums[0];

    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);

        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
};

let nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

console.log(maxSubArray(nums)); // 6
