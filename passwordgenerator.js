function password(){
let lowercase = new Array();
let uppercase = new Array();
let numbers = new Array();
let specialcharacters= new Array();
let result='';
let random =['x','y','z','t'];
for(let i=65;i<=90;i++){
    uppercase.push(String.fromCharCode(i));
}
for(let i=97;i<=122;i++){
    lowercase.push(String.fromCharCode(i));
}
for(let i=48;i<=57;i++){
    numbers.push(String.fromCharCode(i));
}
for(let i=58;i<=64;i++){
    specialcharacters.push(String.fromCharCode(i));
}
for(let i=33;i<=47;i++){
    specialcharacters.push(String.fromCharCode(i));
}

for(let i=0;i<4;i++){
   let tmp = random[Math.floor(Math.random()*random.length)];
let x =lowercase[Math.floor(Math.random()*lowercase.length)];
let y =uppercase[Math.floor(Math.random()*uppercase.length)];
let z =numbers[Math.floor(Math.random()*numbers.length)];
let t =specialcharacters[Math.floor(Math.random()*specialcharacters.length)];
switch(tmp){
    case 'x':
        result += x+y+z+t;
        break;
    case 'y':
        result += y+x+t+z;
        break;
    case 'z':
        result += z+y+x+t;
        break;
    case 't':
        result += t+y+z+x;
        break;
    default:
        break;
}
 
}
document.getElementById('password-display').value= result;
}