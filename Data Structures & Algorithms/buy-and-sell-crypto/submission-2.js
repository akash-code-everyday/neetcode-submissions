class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let i = 0; // Buy pointer
        let j = 1; // Sell pointer
        let maxProfit = 0;

        while (j < prices.length) {
            if (prices[j] > prices[i]) {
                let currentProfit = prices[j] - prices[i];
                if (currentProfit > maxProfit) {
                    maxProfit = currentProfit;
                }
            } else {
                i = j;
            }
            j++;
        }

        return maxProfit;
    }
}
