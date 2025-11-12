const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


const width = Math.floor(canvas.clientWidth * 0.5)
const height = width;
const centerV = Math.floor(canvas.clientHeight * 0.5);
const centerH = Math.floor(canvas.clientWidth * 0.5);
const top = 0;
const bottom = canvas.clientHeight;
const left = 0;
const right = canvas.clientWidth;

ctx.lineWidth = 1;
const scalingFactor = 0.8;
const rotationFactor = (Math.PI * 2) / 20;
let rotation = 0;



const cx = centerH
const cy = centerV
let hw = width * 0.5;

for (let i = 0; i < 20; i++) {

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.rect(- hw, - hw, hw * 2, hw * 2);
    ctx.stroke();
    ctx.restore();

    rotation += rotationFactor;
    hw *= scalingFactor;

}
