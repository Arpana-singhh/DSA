var intersection = function(nums1, nums2) {
    let set = new Set(nums1);

    let result = new Set();

        for(let i = 0; i < nums2.length; i++){
             if (set.has(nums2[i])){
                result.add(nums2[i])
             }
        }
    return  Array.from(result);
};

let nums1 = [1,2,2,1]
let nums2 = [2,2]
console.log(intersection(nums1, nums2))