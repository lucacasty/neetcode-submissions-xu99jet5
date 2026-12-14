class Solution {
    /**
     * @param {string} s
     * @return {string[]}
     */
    restoreIpAddresses(s) {
        let res = [];
        function isValidIp(segment) {
            if (segment.length === 0 || segment.length > 3) return false;
            if (Number(segment) > 255) return false;
            if (segment.length > 1 && segment[0] === "0") return false; 

            return true;
        }
        function backtrack(segments,index) {
            if(index > s.length || segments.length > 4)  return;
            if(segments.length == 4 && index == s.length) {
                res.push(segments.join("."))
                return;
            }

            for(let i=1;i<=3;i++) {
                let newSeg = s.slice(index,index+i);
                console.log(segments.join("."))
                if(isValidIp(newSeg)){
                    segments.push(newSeg);
                    backtrack(segments,index+i);
                    segments.pop();
                }
            }
        }

        backtrack([],0);
        return res;
    }
}