function avarage(arr){
    let sum = 0;
    for (const element of arr) {
        sum = sum + element;
    }
    return sum
}
let number = [2,4,53,8];
let result = avarage(number);
console.log(result);