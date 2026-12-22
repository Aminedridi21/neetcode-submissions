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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    
    isSameTree(p, q) {

        // Both nodes are null
        if (p === null && q === null) {
            return true;
        }

        // Only one node is null
        if (p === null || q === null) {
            return false;
        }

        // Different values
        if (p.val !== q.val) {
            return false;
        }

        // Compare both subtrees
        return this.isSameTree(p.left, q.left) &&
               this.isSameTree(p.right, q.right);
    }

}
