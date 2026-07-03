function linearSearch(arr, val){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === val){
            return i;
        }
    }
    return -1;
}

function binarySearch(arr, val) {
    let left = 0;
    let right = arr.length - 1;
    let middle = Math.floor((left + right) / 2);

    while(arr[middle] !== val && left <= right) {
        if(val < arr[middle]) {
            right = middle - 1;
        } else {
            left = middle + 1;
        }
        middle = Math.floor((left + right) / 2);
    }

    return arr[middle] === val ? middle : -1;
}


// In commonJS moduling exporting is done by `module` global variable

// exporting using module.exports
/*
module.exports = {
    linearSearch,
    binarySearch
}
 */

console.log(exports) // this is an object

exports.binarySearch = binarySearch; // Exporting using exports
