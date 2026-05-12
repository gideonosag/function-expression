"use strict"; 


//  Age calculation using function expression

const calcAge = function(birthYear){
const currentYear = 2026; 
const age = currentYear - birthYear; 

return age; 
}


const ageResult = calcAge(2002); 
console.log(ageResult);



// staffs number calculation using function expression 

const staffs = function(newStaffs){
const currentStaffs = 120; 
const  totalStaffs = currentStaffs + newStaffs; 

return totalStaffs; 
}
const numOfStaffs = staffs(65); 
console.log(numOfStaffs);