// const {insertionSort} = require("./sorting.js"); CommonJS


import defaultVariable from "./sorting.js"
import {insertionSort} from "./sorting.js";

import defaultVariable, {insertionSort} from "./sorting.js";

const arr = [5, 3, 8, 4, 2];

console.log(insertionSort(arr));

// console.log(__dirname); // It is available to global module in commonJS

// console.log(process.cwd());

console.log(defaultVariable)