class Solution {
    /**
     * @param {number[]} heights
     * @param {number} bricks
     * @param {number} ladders
     * @return {number}
     */
    furthestBuilding(heights, bricks, ladders) {
        let i=1;
        const maxHeight = new MinPriorityQueue();

        while(i<heights.length) {
            if(heights[i-1] < heights[i]) {
                let drop = heights[i]-heights[i-1];

                if(maxHeight.size() < ladders) {
                    maxHeight.enqueue(drop);
                }
                else if(ladders > 0 && maxHeight.front() < drop) {
                    if(bricks < maxHeight.front()) {
                        return i-1;
                    } else {
                        bricks -= maxHeight.dequeue(drop);
                        maxHeight.enqueue(drop);
                    }
                } else if(bricks >= drop) {
                    bricks -= drop;
                } else {
                    return i-1;
                }

            }
            i++;
        }

        return i-1;
    }
}
