const btn = document.querySelector('.btn');

btn.addEventListener('click', generatedColor);

function randomColor (){
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return `rgb(${red}, ${green}, ${blue})`

    
};

function generatedColor(){
    btn.style.backgroundColor = randomColor();
    btn.style.color = randomColor();
};
