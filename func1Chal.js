const sortNum = (num, action) => {
    let numString = num.toString(); 
    if (action === "reverse") {
        return numString.split('').reverse().join('');  
    } else if (action === "sort") {
        return numString.split('').sort().join('');     
    }
};

let myreverse = sortNum(14598345, "reverse");
console.log(myreverse);
let mysort = sortNum(14598345, "sort");
console.log(mysort);