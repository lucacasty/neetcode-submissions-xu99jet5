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
     * @return {boolean}
     */
    isSymmetric(root) {
        let queue = [root];

        //BFS
        while(queue.length > 0) {
            let currentQueue = queue;

            //checking for symmetric
            let start = 0;
            let end = currentQueue.length-1;
            
            while(start<end) {
                if((currentQueue[start] ? currentQueue[start].val : null) !== (currentQueue[end] ? currentQueue[end].val : null)) return false;
                start++;
                end--;
            }

            queue = [];
            //adding next queue
            for(let node of currentQueue) {
                if(node) {
                    queue.push(node.left)
                    queue.push(node.right)
                }
            }
        }

        return true;
    }
}
