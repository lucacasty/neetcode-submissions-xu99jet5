class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {character}
     */

    //ABC  ACBA
    //Map A->1 B->1

    findTheDifference(s, t) {
        for(let char of s) {
            t = t.replace(char,"");
        }

        return t;
    }
}
