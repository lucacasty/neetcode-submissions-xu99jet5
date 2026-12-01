class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    //Map to save each letter index found ? NO that can be like 4 as not just 2
    //2 Pointers, one start one end ? Too slow
    //Expanding from center? It could work
    longestPalindrome(s) {


        function expandingFrom(left,right) {
            let str = 0;
            //expanding
            while(left >= 0 && right <=s.length && s[right] == s[left]) {
                str = s.slice(left,right+1);
                right++;
                left--;
            } 
            return str;
        }

        let longestStr = "";

        //starting expanding on each char
        for(let i=0;i<s.length;i++) {
            let indexes = [i,i,i-1,i,i,i+1];
            for(let j=0;j<indexes.length;j+=2) {
                let str = expandingFrom(indexes[j],indexes[j+1]);
                if(str.length > longestStr.length) {
                    longestStr = str;
                }
            }
        }

        return longestStr;
    }
}
