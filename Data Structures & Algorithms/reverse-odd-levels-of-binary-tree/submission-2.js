/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    reverseOddLevels(root) {
        let queue = [root];
        let round = 0;
        //bfs
        while (queue.length > 0) {
            let end = queue.length-1;
            let start = 0;
            let currentQueue = queue;
            queue = [];
            //internal bfs of level
            while(start < currentQueue.length) {
                let elStart = currentQueue[start];
                //if odd preparing array to swap
                if(round % 2 !== 0 && start < end) {
                    let elEnd = currentQueue[end];
                    let tmp = elStart.val;
                    elStart.val = elEnd.val;
                    elEnd.val = tmp;
                }
                //push next level
                if(elStart.left) {      //works for both 
                    queue.push(elStart.left);
                    queue.push(elStart.right);
                }
                start++;
                end--;
            }
            round++;
        }

        return root;
    }
}
