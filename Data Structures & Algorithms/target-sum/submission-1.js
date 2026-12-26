class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {

        const dp = new Map();
        function backtrack(i,sum){
            if(dp.has(i+"-"+sum)) {
                return dp.get(i+"-"+sum);
                
            }
            if(i==nums.length) {
                return (sum == target) ? 1 : 0;
            }

            dp.set(i+"-"+sum,(backtrack(i+1,sum+nums[i]) + backtrack(i+1,sum-nums[i])));
            return dp.get(i+"-"+sum);
        }
        
        return backtrack(0,0);
    }
}
