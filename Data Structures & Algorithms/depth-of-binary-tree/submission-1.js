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
     * @return {number}
     */
    maxDepth(root) {
        let count=0;
        //
        if(root==null){
            return 0;
        }
        //always call the children then gets the max beteween both them and add one;
        let leftdepth=this.maxDepth(root.right);
        let rightdepth=this.maxDepth(root.left);
        
        return 1+Math.max(leftdepth,rightdepth);
    }
}
