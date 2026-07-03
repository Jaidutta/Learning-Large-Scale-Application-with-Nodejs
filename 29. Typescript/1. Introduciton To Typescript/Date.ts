const dob = new Date(1990, 5, 15); // June 15, 1990
console.log(dob); // Fri Jun 15 1990 00:00:00 GMT+0530 (India Standard Time)
const dobString = dob.toDateString(); // "Fri Jun 15 1990"
console.log(dob.getDate()); // 15
console.log(dob.getMonth()); // 5 (June)
console.log(dob.getFullYear()); // 1990

