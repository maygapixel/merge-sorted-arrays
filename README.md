# Merge Sorted Arrays (TypeScript)

A TypeScript implementation of a `merge` function that combines three pre-sorted integer arrays into a single ascending sorted array **without using any built-in sort functions**.

## Problem Statement

Implement the following function signature:
```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```
- `collection_1`: Already sorted from **max to min**.
- `collection_2`: Already sorted from **min (0) to max**.
- `collection_3`: Already sorted from **min (0) to max**.
- **Constraint**: Do not use any built-in `.sort()` functions.

## Approach & Complexity

- **Algorithm**: Three-pointer merge technique. Since `collection_1` is sorted in descending order, its pointer starts at the last index (`length - 1`) and moves backward, while pointers for `collection_2` and `collection_3` start at index `0` and move forward.
- **Time Complexity**: $O(N + M + K)$ where $N, M, K$ are the lengths of the three arrays.
- **Space Complexity**: $O(N + M + K)$ for the output array.

## Prerequisites

- [Node.js](https://nodejs.org) (v18 or higher recommended)
- `npm` (comes with Node.js)

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd merge-sorted-arrays
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Execution

### Run the Example Code
To execute `src/index.ts` and see sample output:
```bash
npm start
```

### Run Unit Tests
To execute the Jest test suite in `tests/merge.test.ts`:
```bash
npm test
```

### Build Project
To compile TypeScript into JavaScript (`dist/`):
```bash
npm run build
```
