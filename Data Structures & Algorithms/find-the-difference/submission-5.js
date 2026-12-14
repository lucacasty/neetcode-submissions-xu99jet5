class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {character}
     */

    findTheDifference(s, t) {
        let xor = 0;
        let totStr = s+""+t;

        for(let char of totStr) {
            xor ^= char.charCodeAt(0); 
        }

        return String.fromCharCode(xor);
    }
}
