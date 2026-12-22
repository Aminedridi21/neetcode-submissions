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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSametree(p,q){
    if(p===null&&q===null){
        return true;
    }
    if(p===null||q===null){
        return false;
    }
    if(p.val!==q.val){
        return false;
    }
    return this.isSametree(p.right,q.right)&&this.isSametree(p.left,q.left);
    
    }
    isSubtree(root, subRoot) {
        
      
    // If subRoot is null(no elements)
    // return true
    if(subRoot===null){
        return true;
    }

    // If root is null
    // return false
    if(root===null){
        return false;
    }
    // Check if both trees are identical
    if(this.isSametree(root,subRoot)){
      return true;
    }
    // Otherwise search left OR right
    return this.isSubtree(root.right,subRoot)||this.isSubtree(root.left,subRoot);    
    }
    
}
