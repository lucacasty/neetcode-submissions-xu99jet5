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
            queue = [];
            let nodes = [];
            //internal bfs of level
            while(currentQueue.length > 0) {
                let el = currentQueue.shift();
                //if odd preparing array to swap
                if(round % 2 !== 0) {
                    nodes.push(el);
                }
                //push next level
                if(el.left) { 
                    queue.push(el.left);
                    queue.push(el.right);
                }
            }
            //swapping
            if(nodes.length > 0) {
                let start = 0;
                let end = nodes.length-1;
                while(start < end) {
                    //three cups
                    let tmp = nodes[start].val;
                    nodes[start].val = nodes[end].val;
                    nodes[end].val = tmp;
                    start++;
                    end--;
                }
            }
            round++;
        }

        return root;
    }
}
