// проверка gmail
document.getElementById("gmail_button").addEventListener("click", function () {
    const gmailInput = document.getElementById("gmail_input").value.trim();
    const resultSpan = document.getElementById("gmail_result");

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (gmailRegex.test(gmailInput)) {
        resultSpan.textContent = "Валидный Gmail!";
        resultSpan.style.color = "lime";
    } else {
        resultSpan.textContent = "Невалидный адрес. Используйте @gmail.com";
        resultSpan.style.color = "red";
    }
});

//Движение блока
const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

let positionX = 0;
let positionY = 0;

const offsetWidth = parentBlock.clientWidth - childBlock.clientWidth;
const offsetHeight = parentBlock.clientHeight - childBlock.clientHeight;

const moveBlock = () => {
    if (positionX < offsetWidth && positionY === 0) {
        positionX++;
    } else if (positionX === offsetWidth && positionY < offsetHeight) {
        positionY++;
    } else if (positionY === offsetHeight && positionX > 0) {
        positionX--;
    } else if (positionX === 0 && positionY > 0) {
        positionY--;
    } else {
        return;
    }

    childBlock.style.left = `${positionX}px`;
    childBlock.style.top = `${positionY}px`;

    requestAnimationFrame(moveBlock);
};

moveBlock();

//Счетчик
let seconds = 0;
let intervalId = null;

const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

startBtn.addEventListener('click', () => {
    if (intervalId === null) {
        intervalId = setInterval(() => {
            seconds++;
            secondsDisplay.textContent = seconds;
        }, 1000);
    }
});

stopBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
    setTimeout(() => {
        seconds = 0;
        secondsDisplay.textContent = seconds;
    }, 300);
});



// 2. Модальное окно при скролле до конца страницы
const modal = document.querySelector('.modal');
const closeModal = modal.querySelector('.modal_close');

const openModal = () => {
    modal.classList.add('show');
};

const closeModalFunc = () => {
    modal.classList.remove('show');
};

closeModal.addEventListener('click', closeModalFunc);

const handleScroll = () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
        openModal();
        window.removeEventListener('scroll', handleScroll);
    }
};

window.addEventListener('scroll', handleScroll);

setTimeout(() => {
    if (!modal.classList.contains('show')) {
        openModal();
    }
}, 10000);


// characters
const charactersContainer = document.querySelector(".characters-list");

const xhrCharacters = new XMLHttpRequest();
xhrCharacters.open("GET", "../data/characters.json");
xhrCharacters.setRequestHeader("Content-Type", "application/json");
xhrCharacters.send();

xhrCharacters.onload = () => {
    if (xhrCharacters.status >= 200 && xhrCharacters.status < 300) {
        const characters = JSON.parse(xhrCharacters.responseText);

        characters.forEach(char => {
            const card = document.createElement("div");
            card.classList.add("character-card");

            card.innerHTML = `
                <div class="character-photo">
                    <img src="${char.photo}" alt="${char.name}">
                </div>
                <h3>${char.name}</h3>
                <p>${char.age}</p>
            `;
            charactersContainer.appendChild(card);
        });
    } else {
        console.error("Ошибка загрузки characters.json");
    }
};

const xhrAny = new XMLHttpRequest();
xhrAny.open("GET", "../data/any.json");
xhrAny.setRequestHeader("Content-Type", "application/json");
xhrAny.send();

xhrAny.onload = () => {
    if (xhrAny.status >= 200 && xhrAny.status < 300) {
        const data = JSON.parse(xhrAny.responseText);
        console.log("ANY JSON FILE:", data);
    } else {
        console.error("Ошибка загрузки any.json");
    }
};


// converter
