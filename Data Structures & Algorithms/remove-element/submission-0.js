
class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let k = 0;
        let nums2 = [];

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== val) {
                k++;
                nums2.push(nums[i]);
            }
        }

        // Modifier le tableau original
        for (let i = 0; i < k; i++) {
            nums[i] = nums2[i];
        }

        return k;
    }
}
