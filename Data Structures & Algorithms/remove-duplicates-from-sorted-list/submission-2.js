/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    deleteDuplicates(head) {
        let node = head;

        //Iterate the list
        while(node) {
            //Check if last node saved value is equal to the current
            while(node.next && node.next.val === node.val) {
                node.next = node.next.next;
            }

            //skip to next node
            node = node.next;
        }


        //Return head
        return head;
    }
}
