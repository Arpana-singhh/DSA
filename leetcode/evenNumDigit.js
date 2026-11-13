// var findNumbers = function(nums) {
//     let count2 = 0
//     for (let i = 0; i < nums.length; i++) {
//         let digits = nums[i].toString().split("");
//         let count = 0;
//         for(let j = 0 ; j < digits.length ; j++){
//             count ++
//         }
//         if (count % 2 == 0){
//            count2++
//         }
//     }

//     return count2;

// };

// let nums = [12,345,2,6,7896];
// console.log(findNumbers(nums))


var findNumbers = function(nums) {
    let count2 = 0;

    for (let i = 0; i < nums.length; i++) {
        let num = nums[i];
        let count = 0;

        while (num > 0) {
            num = Math.floor(num / 10);
            count++;
        }

        if (count % 2 === 0) {
            count2++;
        }
    }

    return count2;
};

let nums = [12, 345, 2, 6, 7896];

console.log(findNumbers(nums));