class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let mut = new Map();
        for(let num of nums){
            if(!mut.has(num)){
                mut.set(num,[]);
            }
            mut.get(num).push(num);
        }
        return Array.from(mut.values()).sort((a,b)=>b.length-a.length).slice(0,k).map(group=>group[0]);
    }
}
