function countZero(string){
    let count = 0;
    for (const element of string) {
        if(element ==='0'){
            count++;
        }
    }
    return count
}
let string = '100011001'
let result = countZero(string);
console.log(result);