class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        if (prices.length < 2) {
            return 0;
        }

        let buy_price = prices[0];
        let sell_price = 0;

        for (let i = 1; i < prices.length; i++) {

            if (prices[i] < buy_price) {
                buy_price = prices[i];
            }

            let profit = prices[i] - buy_price;

            if (profit > sell_price) {
                sell_price = profit;
            }
        }

        return sell_price;
    }
}