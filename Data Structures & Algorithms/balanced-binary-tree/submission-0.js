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
    isBalanced(root) {

        function depth(node) {
            if (node === null) {
                return 0;
            }

            let leftDepth = depth(node.left);

            // Left subtree is already unbalanced
            if (leftDepth === -1) {
                return -1;
            }

            let rightDepth = depth(node.right);

            // Right subtree is already unbalanced
            if (rightDepth === -1) {
                return -1;
            }

            // Check the difference between the two heights
            if (Math.abs(leftDepth - rightDepth) > 1) {
                return -1;
            }

            // Return the height of the current subtree
            return 1 + Math.max(leftDepth, rightDepth);
        }

        return depth(root) !== -1;
    }
}

