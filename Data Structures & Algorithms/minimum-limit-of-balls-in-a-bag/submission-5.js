class Solution {
    /**
     * @param {number[]} nums
     * @param {number} maxOperations
     * @return {number}
     */
    minimumSize(nums, maxOperations) {
        nums.sort((a,b) => b-a);
        let left = 1;
        let right = nums[0];
        let min = right;
        while(left<=right){
            let split = Math.floor((right-left)/2)+left; 
            console.log(split);
            let op = 0;
            let j=0;
            while(j<nums.length && nums[j]>split){
                op += Math.ceil(nums[j]/split)-1;
                j++;
            }
            if(op<=maxOperations){
                min = Math.min(split,min);
                right = split-1;
            } else {
                left = split+1;
            }
        }

        return min;
    }
}
