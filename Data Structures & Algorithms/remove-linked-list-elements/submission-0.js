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
        let node = new ListNode(0,null);
        let newHead = null;
        
        while(head !== null) {
            if(head.val !== val) {
                let newNode = new ListNode(head.val,null)
                node.next = newNode;
                node = newNode;
                if(!newHead)    newHead = newNode;
            }
            head = head.next;
        }
        return newHead;
    }
}
