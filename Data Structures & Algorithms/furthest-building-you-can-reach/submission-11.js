class Solution {
    furthestBuilding(heights, bricks, ladders) {
        const pq = new MinPriorityQueue();

        for(let i = 1; i < heights.length; i++) {
            let diff = heights[i] - heights[i-1];

            if(diff > 0) {
                pq.enqueue(diff);
            }

            if(pq.size() > ladders) {
                bricks -= pq.dequeue();

                if(bricks < 0) return i-1;
            }
        }

        return heights.length - 1;
    }
}