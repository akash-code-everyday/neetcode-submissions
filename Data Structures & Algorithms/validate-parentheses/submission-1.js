class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        // if((s.length)%2 !== 0) return false;
        let stack = [];
        let pairObject = {
            '(':')',
            '{':'}',
            '[':']'
        }
        for(let str of s){
            if(pairObject[str]){
                stack.push(pairObject[str]);
            }
            else{
                if(stack.pop() !== str){
                return false;
                }
            }
        }
        return stack.length == 0;
    }
}
