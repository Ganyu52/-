const canvas = document.getElementById("treeCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function uploadPhotos() {
    const files = document.getElementById("photos").files;
    if (files.length === 0) return;

    document.getElementById("loading").style.display = "block";

    const formData = new FormData();
    for (let f of files) {
        formData.append("photos", f);
    }

    fetch("/upload", { method: "POST", body: formData })
        .then(res => res.json())
        .then(data => {
            document.getElementById("loading").style.display = "none";
            document.getElementById("upload-area").style.display = "none";
            document.getElementById("bgm").play();
            startSlideshow(data.images);
        });
}

function startSlideshow(images) {
    const box = document.getElementById("slideshow");
    box.style.display = "block";
    let index = 0;

    const img = document.createElement("img");
    box.appendChild(img);

    const interval = setInterval(() => {
        img.src = images[index];
        index++;
        if (index >= images.length) {
            clearInterval(interval);
            box.style.display = "none";
            drawTree(images);
        }
    }, 2000);
}

function drawTree(images) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 树
    ctx.fillStyle = "#0a5";
    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(canvas.width/2, 150 + i*80);
        ctx.lineTo(canvas.width/2 - 200 + i*30, 350 + i*80);
        ctx.lineTo(canvas.width/2 + 200 - i*30, 350 + i*80);
        ctx.closePath();
        ctx.fill();
    }

    // 星星
    ctx.fillStyle = "gold";
    ctx.beginPath();
    ctx.arc(canvas.width/2, 120, 20, 0, Math.PI * 2);
    ctx.fill();

    // 照片挂树
    images.forEach((src, i) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
            const x = canvas.width/2 + Math.cos(i) * 200;
            const y = 250 + i * 60;
            ctx.drawImage(img, x - 40, y - 40, 80, 80);
            ctx.strokeStyle = "gold";
            ctx.strokeRect(x - 40, y - 40, 80, 80);
        };
    });
}

