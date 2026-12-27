class Solution {
    /**
     * @param {string[]} words
     * @param {string} pref
     * @return {number}
     */
    prefixCount(words, pref) {
        let count = 0;
        for (let word of words) {
            if(word.slice(0,pref.length) == pref) {
                count++;
            }
        }

        return count;
    }
}
