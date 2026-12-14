class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {character}
     */

    //ABC  ACBA
    //Map A->1 B->1

    findTheDifference(s, t) {
        const mapOccurencies = new Map();

        for(let char of t) {
            mapOccurencies.set(char,((mapOccurencies.get(char) || 0)+1));
        }

        for(let char of s) {
            let currentOccurance = mapOccurencies.get(char);
            if(currentOccurance > 1) {
                mapOccurencies.set(char,currentOccurance-1);
            } else {
                mapOccurencies.delete(char);
            }
        }   

        console.log(mapOccurencies)

        return [...mapOccurencies.keys()];
    }
}
