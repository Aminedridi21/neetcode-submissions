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
    reverseList(head) {
    let previous=null;
    let current=head;
    while(current!=null){
        //we save first the next element of the list pointing to the rest of list to not loose it.
        let next = current.next;
        //point the current to the previous element to reverse the order;
        current.next=previous;
        //advance the previous to the current element ;
        previous=current;
        //advance in the list to the next node ;
        current=next;
    }
    return previous;

    }
}
