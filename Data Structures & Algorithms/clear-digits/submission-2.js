class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    clearDigits(s) {
        s = s.split("");
        let i=1;
        let j=0;
        while(i<s.length) {
            if(!isNaN(s[i]) && isNaN(s[j])) {
                s[i] = "";
                s[j] = "";
                j--;
            } else {
                j=i;
            }
            i++;
        }

        return s.join("");
    }
}
