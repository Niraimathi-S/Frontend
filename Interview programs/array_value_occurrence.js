// Find number occurrence count in an array

let arr = [1,1,3,2,4,2,3];
console.log(arr);
let countResult = {};

for (let i = 0; i<arr.length;i++) {
  console.log(countResult.hasOwnProperty(arr[i]))
    if(countResult.hasOwnProperty(arr[i])) {
        countResult[arr[i]] += countResult[arr[i]]
        console.log(countResult)
    } else {
      countResult[arr[i]] = 1;
      console.log(countResult)
    }
}
