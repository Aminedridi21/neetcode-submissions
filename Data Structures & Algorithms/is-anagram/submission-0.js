class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       
        if(s.length!==t.length){
            return false;
        }
        for (let i=0;i<s.length;i++){
            let index=t.indexOf(s[i]);

            if(index === -1){
                return false;
            }
            t=t.slice(0,index)+t.slice(index+1);
        }
        return true;
             
    }   
    
}
