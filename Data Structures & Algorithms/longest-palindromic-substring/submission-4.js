class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    //Map to save each letter index found ? NO that can be like 4 as not just 2
    //2 Pointers, one start one end ? Too slow
    //Expanding from center? It could work
    longestPalindrome(s) {
        let longest = 0;
        let longestStr = "";

        //starting expanding on each char
        for(let i=0;i<s.length;i++) {
            //setting indexes
            let left = i;
            let right = i;
            //expanding
            while(left >= 0 && right <=s.length && s[right] == s[left]) {
                if(longest < right-left+1) {
                    longest = right-left+1;
                    longestStr = s.slice(left,right+1);
                }
                right++;
                left--;
            } 

            //setting indexes
            left = i;
            right = i+1;
            //expanding
            while(left >= 0 && right <=s.length && s[right] == s[left]) {
                if(longest < right-left+1) {
                    longest = right-left+1;
                    longestStr = s.slice(left,right+1);
                }
                right++;
                left--;
            } 

                        //setting indexes
            left = i-1;
            right = i;
            //expanding
            while(left >= 0 && right <=s.length && s[right] == s[left]) {
                if(longest < right-left+1) {
                    longest = right-left+1;
                    longestStr = s.slice(left,right+1);
                }
                right++;
                left--;
            } 
        }

        return longestStr;
    }
}
