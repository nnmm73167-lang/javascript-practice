function findNreapeat(arr){

    let charc = {}
    for(let ch of arr){
        charc[ch] = (charc[ch] || 0) + 1
        
    }
    for(let ch of arr){
        if(charc[ch] === 1){
            return ch
        }
    }
    
    return null
}
console.log(findNreapeat("jjjjhhmhhokk"))