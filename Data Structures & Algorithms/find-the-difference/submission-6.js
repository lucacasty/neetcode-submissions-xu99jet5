class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {character}
     */

    findTheDifference(s, t) {
        let xor = 0;

        for(let char of s+t) {
            xor ^= char.charCodeAt(0); 
        }

        return String.fromCharCode(xor);
    }
}
