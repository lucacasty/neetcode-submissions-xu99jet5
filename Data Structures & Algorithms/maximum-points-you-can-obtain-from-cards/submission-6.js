class Solution {
    /**
     * @param {number[]} cardPoints
     * @param {number} k
     * @return {number}
     */
    maxScore(cardPoints, k) {
        let sum = 0;
        for(let i=0;i<k;i++) {
            sum += cardPoints[i];
        }

        let maxSum = sum;
        let j = cardPoints.length-1;
        for(let i=k-1;i>=0;i--) {
            sum -= cardPoints[i];
            sum += cardPoints[j];
            j--;
            maxSum = Math.max(maxSum,sum);
        }

        return maxSum;
    }
}
