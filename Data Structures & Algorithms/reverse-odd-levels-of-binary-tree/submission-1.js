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
        while (queue.length>0) {
            let currentQueue = queue;
            let count = 0;
            queue = [];
            //internal bfs of level
            while(currentQueue.length > 0) {
                let el = currentQueue.shift();
                //if odd preparing array to swap
                if(round % 2 !== 0 && currentQueue.length-1-count >= 0) {
                    let tmp = el.val;
                    el.val = currentQueue[currentQueue.length-1-count].val;
                    currentQueue[currentQueue.length-1-count].val = tmp;
                    count++;
                }
                //push next level
                if(el.left) { 
                    queue.push(el.left);
                    queue.push(el.right);
                }
            }
            round++;
        }

        return root;
    }
}
