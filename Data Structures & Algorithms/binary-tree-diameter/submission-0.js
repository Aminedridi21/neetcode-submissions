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
    diameterOfBinaryTree(root) {
        //variable to compare the max depth with
        let diameter=0;
        function depth(node){
         if(node===null){
            return 0;
        }
        let rightdepth=depth(node.right);
        let leftdepth=depth(node.left);
        //the diameter is the sum beteween rightsubtree and left one the we do the max to get the diameter ;
        diameter=Math.max(diameter,rightdepth+leftdepth);
        //calculate the max depth of the tree;
        return 1+Math.max(rightdepth,leftdepth);
        }
        depth(root);
        return diameter;
    }
}
