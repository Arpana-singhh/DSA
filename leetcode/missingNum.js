// var missingNumber = function(nums) {
//     for (let i = 0 ; i <= nums.length ; i++){
//         if (!nums.includes(i)){
//             return i;
//         }
//     }
// };

// let  nums = [0,2];
// console.log(missingNumber(nums));

var missingNumber = function(nums) {
    let n = nums.length;

    let expectedSum = n * (n + 1) / 2;

    let actualSum = 0;

    for(let i = 0; i < nums.length; i++) {
        actualSum += nums[i];
    }

    return expectedSum - actualSum;
};

let nums = [0, 2];
console.log(missingNumber(nums)); // 1
