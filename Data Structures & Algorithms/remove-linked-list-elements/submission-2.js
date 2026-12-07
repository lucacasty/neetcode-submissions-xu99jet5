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
     * @param {number} val
     * @return {ListNode}
     */
    removeElements(head, val) {
        let newHead = null;
        let nodeToAppend = new ListNode(0,null);
        while(head != null) {
            if(head.val !== val) {
                nodeToAppend.next = head;
                nodeToAppend = nodeToAppend.next;
                if(!newHead) newHead = head;
            } else {
                nodeToAppend.next = null;
            }
            head = head.next;
        }

        return newHead;
    }
}
