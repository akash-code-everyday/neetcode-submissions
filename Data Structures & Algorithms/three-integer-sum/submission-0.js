class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let sortedNums = nums.sort((a,b)=>a-b);
        let myset = new Set();
        for(let i=0 ; i<nums.length-2 ; i++){
            let right = nums.length -1
            let left = i+1;
            while(left<right){
                if(sortedNums[i]+sortedNums[left]+sortedNums[right]>0){
                    right--;
                }
                else if(sortedNums[i]+sortedNums[left]+sortedNums[right]<0){
                    left++;
                }
                else{
                myset.add(`${sortedNums[i]},${sortedNums[left]},${sortedNums[right]}`);
                left++; 
                right--;
                }
            }
        }
        return Array.from(myset).map(str => str.split(",").map(Number));
    }
}
