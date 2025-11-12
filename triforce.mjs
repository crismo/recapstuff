
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
ctx.lineWidth = 3;

const width = Math.floor(canvas.clientWidth * 0.25)
const centerV = Math.floor(canvas.clientWidth * 0.5);
const centerH = Math.floor(canvas.clientHeight * 0.5);
const top = 0;
const bottom = canvas.clientHeight;
const left = 0;
const right = canvas.clientWidth;

const triangles = [
    {
        type: "stroke",
        color: "red",
        start: { x: centerV, y: top },
        verticies: [{ x: centerV + width * 0.5, y: top + width * 0.5 },
        { x: centerV - width * 0.5, y: top + width * 0.5 },
        { x: centerV, y: top }]
    },
    {
        type: "stroke",
        color: "red",
        start: { x: centerV - width * 0.5, y: top + width * 0.5 },
        verticies: [{ x: centerV - width, y: top + width },
        { x: centerV, y: top + width },
        { x: centerV - width * 0.5, y: top + width * 0.5 }]
    },
    {
        type: "stroke",
        color: "red",
        start: { x: centerV + width * 0.5, y: top + width * 0.5 },
        verticies: [{ x: centerV, y: top + width },
        { x: centerV + width, y: top + width },
        { x: centerV + width * 0.5, y: top + width * 0.5 }]
    },
    {
        type: "fill",
        color: "green",
        start: { x: centerV + width * 0.5, y: top + width * 0.5 },
        verticies: [{ x: centerV, y: top + width },
        { x: centerV - width * 0.5, y: top + width * 0.5 },
        { x: centerV + width * 0.5, y: top + width * 0.5 }]
    }
]

drawPolygons(triangles);

function drawPolygons(polygons) {
    ctx.clearRect(0, 0, left, right)

    for (let poly of polygons) {

        ctx.beginPath();
        ctx.moveTo(poly.start.x, poly.start.y);

        for (let point of poly.verticies) {
            ctx.lineTo(point.x, point.y);
        }

        if (poly.type === "stroke") {
            ctx.strokeStyle = poly.color;
            ctx.stroke();
        } else {
            ctx.fillStyle = poly.color;
            ctx.fill();
        }
    }

}

// Call at moste 1 time