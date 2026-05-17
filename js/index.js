let screenHeight = window.innerHeight;
let screenWidth = window.innerWidth;
let baseTop = screenHeight> 250 ? 250 : screenHeight - 120;
let baseTop2 = window.innerHeight > 250 ? 250 : window.innerHeight -120;
let baseLeft = screenWidth + 150;
let baseLeft2 = -150;
let topPosition = baseTop;
let topPosition2 = baseTop2;
let leftPosition = baseLeft;
let leftPosition2 = baseLeft2;
const elSkip = document.querySelector("#skip");
let canvas;
let ctx;

function goToIntro() {
    window.location.href = "intro.html";
}

function doSetUp(){
    document.documentElement.style.overflowX = "hidden";

    canvas = document.querySelector("#myCanvas");
    ctx = canvas.getContext("2d");

    requestAnimationFrame(() => {
        drawFlowers();
    });

    setInterval(flyButterfly1, 100);
    setInterval(flyButterfly2, 100);

    setTimeout(() => {
        goToIntro(); 
    }, 20000);
}

let flowers = [
    {x: 60, y: 220},
    {x: 140, y: 240},
    {x: 220, y: 210},
    {x: 300, y: 250},
    ];

function drawFlowers(){
    let footer = document.querySelector("#pageFooter");

    let groundY = canvas.height - footer.offsetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    flowers.forEach(f => {
        drawFlower(f.x, groundY);
    });
}

let randomColour = () => 
    Math.floor(Math.random() * 16777215).toString(16);

let drawFlower = function (x, y) {

    ctx.save();
    ctx.translate(x, y);

    //stem
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(0, 40, 10, 80, 0, 120);
    ctx.strokeStyle = "DarkGreen";
    ctx. lineWidth = 3;
    ctx.stroke();
    ctx.closePath();

    //petals
    for(let i = 0; i < 24; i++){
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(50, -10, 50, 10, 0, 0);
        ctx.fillStyle = "#" + randomColour();
        ctx.strokeStyle = "#" + randomColour();
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
        ctx.rotate(Math.PI / 12);
    }

    //center
    ctx.beginPath();
    ctx.arc(0, 0, 6 ,0, Math.PI * 2);
    ctx.fillStyle = "gold";
    ctx.fill();
    ctx.restore()
};

const flyButterfly1 = function (){
    let butterfly1 = document.querySelector("#butterfly1");
    butterfly1.style.left = leftPosition + "px";
    butterfly1.style.top = topPosition + "px";

    topPosition -=3;
    leftPosition -=10;

    if(topPosition <= -120 || leftPosition < -150){

        topPosition = baseTop;
        leftPosition = baseLeft;
    }
};

const flyButterfly2 = function(){
    let butterfly2 = document.querySelector("#butterfly2");
    butterfly2.style.left = leftPosition2 + "px";
    butterfly2.style.top = topPosition2 + "px";

    topPosition2 -= 3;
    leftPosition2 += 10;

    if (topPosition2 <= -120 || leftPosition2 > window.innerWidth + 150){
        topPosition2 = baseTop2;
        leftPosition2 = baseLeft2;
    }
}

elSkip.addEventListener("click", () =>{
    goToIntro();
});

window.addEventListener("resize", () =>{
    drawFlowers();
});

addEventListener("load", doSetUp, false);
