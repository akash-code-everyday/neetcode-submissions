class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let currentNumber = 0;
        while(currentNumber <= nums.length-1){
        let currentCompareNumber = target-nums[currentNumber];
        for(let i=0;i<nums.length;i++){
            if(currentNumber === i) continue;
            if(currentCompareNumber === nums[i]) return [currentNumber,i];
        }
        currentNumber++;
        }
    }
}
