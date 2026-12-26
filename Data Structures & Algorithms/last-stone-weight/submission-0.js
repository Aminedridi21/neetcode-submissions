class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
           while(stones.length>1){
           for(let i=0 ; i <stones.length-1;i++){
            for(let j=i+1 ; j <stones.length;j++){
            if(stones[i]>stones[j]){
            let swap=stones[i];
            stones[i]=stones[j];
            stones[j]=swap;
            }
            
            }
           }
           let current=stones[stones.length-1]-stones[stones.length-2];
           stones.length=stones.length-2;
           if(current!==0){stones.push(current);

           }
           }
           
            
        return stones.length ? stones[0] : 0;
        
    }
}
