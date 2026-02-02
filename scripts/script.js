const conDiv = document.getElementById("container");
let activeBtn = false;

function createGrid(size) {
    conDiv.innerHTML = '';
    let boxSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        const div = document.createElement('div');
        div.classList.add("grid-item");

        div.style.width = boxSize + "px";
        div.style.height = boxSize + "px";
        
        div.dataset.darkness = 0;
        div.dataset.hue = "";

        div.addEventListener('mouseover', function() {
            if (activeBtn) {
                this.style.background = "";
                this.dataset.darkness = 0;
                this.dataset.hue = "";
            }
            else {
                let level = parseInt(this.dataset.darkness);
                if (level < 10) {
                    
                    if (level === 0) {
                        this.dataset.hue = Math.floor(Math.random() * 360);
                    }
                    level++;
                    this.dataset.darkness = level;
                    const hue = this.dataset.hue;
                    let lightness = 100 - (level * 10);
                    this.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;
                }
            }
        });
        conDiv.appendChild(div);
    }
}

const newGridSizeBtn = document.getElementById("new-grid-size-btn");
newGridSizeBtn.addEventListener('click', function() {
    let inputSize;
    while (true) {
        let input = prompt("How many grid should be in a row? (Max: 100)");
        if (input === null) break;

        inputSize = parseInt(input);

        if (inputSize > 100 || inputSize < 1 || isNaN(inputSize)) {
            alert("Wrong input. Please enter a number between 1 and 100.");
        } else {
            createGrid(inputSize);
            break;
        }
    }
});

const clearBtn = document.getElementById("clear-btn");

clearBtn.addEventListener('click', function() {
    const allGrid = document.querySelectorAll(".grid-item");
    allGrid.forEach(function(actualGrid) {
        actualGrid.style.backgroundColor = "";
        actualGrid.dataset.darkness = 0;
        actualGrid.dataset.hue = "";
    });
});

const removeColorBtn = document.getElementById("erase-btn");
removeColorBtn.addEventListener('click', function() {
    activeBtn = !activeBtn;

    if (activeBtn) {
        removeColorBtn.textContent = "Erase ON (Click to draw)";
        removeColorBtn.style.backgroundColor = "red";
    } else {
        removeColorBtn.textContent = "Erase OFF";
        removeColorBtn.style.backgroundColor = "";
    }
});

createGrid(16);