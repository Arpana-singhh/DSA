// var productExceptSelf = function(nums) {
//     let res = [];
//     for(let i = 0 ; i < nums.length ; i++){
//             let result = 1;
//         for(let j = 0 ; j < nums.length ; j++ ){
//             if (j !== i){
//               result = result * nums[j]
//             }
//         }
//         res.push(result)
//     }
//     return res

// };
   
// let nums =  [1, -1]
// console.log(productExceptSelf(nums)); 

// var productExceptSelf = function(nums) {
//     let prefix = [];
//     let postfix = [];
//     let res = [];
//     prefix[0] = 1;
//     for(let i = 1 ; i < nums.length ; i++){
//         prefix[i] = prefix[i-1] * nums[i-1];
//     }
//     postfix[nums.length - 1] = 1;
//     for(let i = nums.length - 2 ; i >= 0 ; i--){
//         postfix[i] = postfix[i+1] * nums[i+1];
//     }
//     for(let i = 0 ; i < nums.length ; i++){
//         res[i] = prefix[i] * postfix[i];
//     }
//     return res;
// };
   
// let nums = [1,2,3,4];
// console.log(productExceptSelf(nums)); 


var productExceptSelf = function(nums) {
    let answer = new Array(nums.length).fill(1);

    // Pass 1: Calculate prefix products (left side)
    let leftProduct = 1;

    for (let i = 0; i < nums.length; i++) {
        answer[i] = leftProduct;
        leftProduct *= nums[i];
    }

    // Pass 2: Calculate suffix products (right side)
    let rightProduct = 1;

    for (let i = nums.length - 1; i >= 0; i--) {
        answer[i] *= rightProduct;
        rightProduct *= nums[i];
    }

    return answer;
};

let nums = [1,2,3,4];
console.log(productExceptSelf(nums)); 

