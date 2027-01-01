// 1\. Remove all duplicate elements from an array without using Set.

function removeDup(arr){
    let char ={}
    let result = []
    for(ch of arr){
      if(!char[ch]){
        char[ch] = true
        result.push(ch)
      }
    }
    console.log(result)
    return
}
removeDup([1,2,2,3])