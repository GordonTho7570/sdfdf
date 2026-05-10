let count = Number(prompt("Создание кубов"));

for (let i = 0; i < count; i++) {
    let cube = document.createElement("div");

    cube.style.width = "100px";
    cube.style.height = "100px";
    cube.style.backgroundColor = "lightblue";
    cube.style.margin = "5px";
    cube.style.display = "inline-block";
    cube.style.display = "flex";
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);    
    let b = Math.floor(Math.random() * 256);
    cube.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    cube.textContent = i + 1;
    cube.style.justifyContent = "center";
    cube.style.alignItems = "center";
    document.body.appendChild(cube);
}

console.log(count);


