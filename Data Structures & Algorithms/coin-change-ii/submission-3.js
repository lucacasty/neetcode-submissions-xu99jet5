class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {

        const map = new Map();

        function backtrack(i,sum) {
            if(map.has(i+"-"+sum)) {
                return map.get(i+"-"+sum);
            }
            if(sum > amount || i == coins.length) {
                return 0;
            } else if(sum == amount){
                return 1;
            }

            map.set(i+"-"+sum,(backtrack(i,sum+coins[i]) + backtrack(i+1,sum)));
            return map.get(i+"-"+sum);
        }

        return backtrack(0,0);
    }
}
