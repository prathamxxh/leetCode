//Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// You can return the answer in any order.

//I think first we should selest a element for ef 0 then add it with other ele anc check if yes then ok 
//if no then next element

// Input: nums = [3,2,4], target = 6
// Output: [1,2]


// let nums  = [3,2,4]
// let target = 6 
// let output = []
      
// function twoSums(num,target){
    
//     for(let i = 0; i < nums.length; i++ ){
//     let a = (nums[i])
//     // console.log(a)
   
//    for(let j = 1; j < nums.length; j++ ){
//     if( a + nums[j] === target ){
//       output.push(nums[j])
//       console.log(output)
//     }
//     else{
//     //    console.log("No")
//     }
//    }
// }
// }

// twoSums(nums,target);

//Your logic

//now you took a hint

let nums  = [3,2,4]
let target = 6 


function twoSums(){
    for(let i = 0; i <nums.length; i++){

        for(let j = i+1; j <nums.length; j++){

            if(nums[i] + nums[j] === target){
                return [i,j]
            }
        }
    }
}

console.log(twoSums(nums,target));