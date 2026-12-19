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
    invertTree(root) {
        //the algorithm is recursive :
        if(root===null){
            return null;
            //this is the stoping condition
        }
        //swaping the nodes;
        let temp=root.right;
        root.right=root.left;
        root.left=temp;
        //calling the children with recursion for swap.
        this.invertTree(root.right);
        this.invertTree(root.left);
        
        return root;
    }
    
}
