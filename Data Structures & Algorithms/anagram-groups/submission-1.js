class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let sortedMap = new Map();
        for(const str of strs){
        let sortedStr = str.split('').sort().join('');
        if(!sortedMap.has(sortedStr)){
            sortedMap.set(sortedStr,[]);
        }
        sortedMap.get(sortedStr).push(str);
        }
        return Array.from(sortedMap.values());
    }
}