// var containsDuplicate = function(nums) {
//     for (let i = 0 ; i < nums.length; i++){
//         let count = 0 ; 
//         for (let j = 0 ; j < nums.length ; j++){
//             if (nums[i] == nums[j]){
//                 count++;
//             }
//         }

//         if (count > 1){
//             return true
//          }    
        
//     }
//      return false
    
// };

// let nums =[2,14,18,22,22];
// console.log(containsDuplicate(nums))

var containsDuplicate = function(nums) {
   const set = new Set(nums);
   const arr = [...set]
   if (nums.length !== arr.length){
      return true
   }
   else{
    return false
   }
};

let nums =[2,14,18,80,9];
console.log(containsDuplicate(nums))


// var containsDuplicate = function(nums) {
//     const set = new Set(nums);

//     if (nums.length !== set.size) {
//         return true;
//     } else {
//         return false;
//     }
// };