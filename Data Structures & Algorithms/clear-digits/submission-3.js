class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    clearDigits(s) {
        let stack = [];

        for(let i=0;i<s.length;i++) {
            if(isNaN(s[i])) {
                stack.push(s[i]);
            } else {
                stack.pop();
            }
        }

        return stack.join("");
    }
}
