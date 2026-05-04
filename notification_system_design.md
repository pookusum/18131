# Stage 1 – Priority Notification System

## Approach

- Fetched notifications from API using axios
- Assigned priority based on type:
  - Placement > Result > Event
- Sorted notifications using:
  1. Priority (higher first)
  2. Timestamp (latest first)
- Selected top 10 notifications

## How it works

- Each notification is given a weight
- Sorting ensures most important + recent notifications come first

## Optimization (for future incoming data)

- Instead of sorting every time:
  - We can use a Min Heap of size 10
- This keeps only top 10 notifications efficiently
- Time complexity improves to O(log n)

## Conclusion

This solution ensures users always see the most important and recent notifications first.