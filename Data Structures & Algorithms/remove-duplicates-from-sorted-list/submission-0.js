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
        if(!head)  return head;
        let lastNode = head;
        let node = lastNode.next;

        //Iterate the list
        while(node) {
            //Check if last node saved value is equal to the current
            if(node.val == lastNode.val) {
                //If is equal lastNode.next
                lastNode.next = null;
            } else {
                //If not linking last node to the current one, last node become the current
                lastNode.next = node;
                lastNode = node;
            }
            //skip to next node
            node = node.next;
        }


        //Return head
        return head;
    }
}
