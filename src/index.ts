import { merge } from './merge';

const collection_1 = [9, 7, 5, 3, 1]; // max to min
const collection_2 = [0, 2, 4, 6, 8]; // min to max
const collection_3 = [1, 5, 10, 12];  // min to max

const merged = merge(collection_1, collection_2, collection_3);
console.log('Input collection_1 (max -> min):', collection_1);
console.log('Input collection_2 (min -> max):', collection_2);
console.log('Input collection_3 (min -> max):', collection_3);
console.log('Merged Result (ascending):', merged);
