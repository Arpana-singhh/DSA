// var majorityElement = function(nums) {
//     let map = new Map();
//     let max = 0;
//     let result = 0;
//     for(let i = 0 ; i < nums.length ; i++){
//         if(map.has(nums[i])){
//             map.set(nums[i], map.get(nums[i]) + 1)
//         }else{
//             map.set(nums[i], 1)
//         }
        
//     }
//      for(let [key, value] of map) {
//       if(max < value){
//         max = value;
//          result = key;
//       }
//     }

//     return result;

    
// };

// const nums =[2,2,1,1,1,2,2]
// console.log(majorityElement(nums));

// Boyer-Moore Voting Algorithm

var majorityElement = function(nums) {
   let candidate = 0;
   let count = 0;
    for(let num of nums){
        if (count == 0){
            candidate = num
        }

        if(candidate == num){
            count ++
        }else {
            count --
        }
    }

    return candidate
    
};

const nums =[2,2,1,1,1,2,2]
console.log(majorityElement(nums));