
const strReverse = (data) => {

    let arrString = data.split("");  
    arrString.reverse(); 
    let rString="";

    arrString.forEach(character => {
        rString += `${character}`;
    });
    
    return rString;

};

let mysort = strReverse('john is a junior javascript developer');
console.log(mysort);

