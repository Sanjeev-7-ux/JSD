const tamil = Number(prompt("enter your tamil mark:"));
const english = Number(prompt("enter your english mark:"));
const cs = Number(prompt("enter your cs mark:"));
const physics = Number(prompt("enter your physics mark:"));
const chemistry = Number(prompt("enter your tamil mark:"));
const maths= Number(prompt("enter your tamil mark:"));

const cutt_off = maths+chemistry+physics/3;

document.write("tamil mark:"+tamil+"<br>")
document.write("english mark:"+english+"<br>")
document.write("chemistry mark:"+chemistry+"<br>")
document.write("maths:"+maths+"<br>")
document.write("physics mark:"+physics+"<br>")
document.write("cs:"+cs+"<br>")
document.write("cut off:"+cutt_off)