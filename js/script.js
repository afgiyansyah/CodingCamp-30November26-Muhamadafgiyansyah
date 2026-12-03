const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = 'Mode Terang';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
});

const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveName');
let savedName = localStorage.getItem('userName') || '';

if (savedName) nameInput.value = savedName;

saveNameBtn.addEventListener('click', () => {
    savedName = nameInput.value.trim();
    localStorage.setItem('userName', savedName);
    alert('Tersimpan!');
});

function updateTime() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock').textContent = `${h}:${m}:${s}`;

    const hourNum = now.getHours();
    let greet = "Halo";
    if (hourNum < 11) greet = "Selamat Pagi";
    else if (hourNum < 15) greet = "Selamat Siang";
    else if (hourNum < 18) greet = "Selamat Sore";
    else greet = "Selamat Malam";

    if (savedName) {
        document.getElementById('greeting').textContent = `${greet}, ${savedName}!`;
    } else {
        document.getElementById('greeting').textContent = `${greet}!`;
    }
}
setInterval(updateTime, 1000);
updateTime();

let timerId = null;
let timeLeft = 1500;
const timerDisplay = document.getElementById('timerDisplay');

function showTimer() {
    const min = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const sec = String(timeLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${min}:${sec}`;
}

document.getElementById('startBtn').addEventListener('click', () => {
    if (!timerId) {
        timerId = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                showTimer();
            } else {
                clearInterval(timerId);
                timerId = null;
                alert('Waktu habis!');
            }
        }, 1000);
    }
});

document.getElementById('stopBtn').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 1500;
    showTimer();
});

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((t, idx) => {
        const li = document.createElement('li');
        if (t.done) li.classList.add('completed');

        const span = document.createElement('span');
        span.textContent = t.text;
        span.style.cursor = 'pointer';
        span.addEventListener('click', () => {
            tasks[idx].done = !tasks[idx].done;
            saveTasks();
            renderTasks();
        });

        const del = document.createElement('button');
        del.textContent = 'X';
        del.className = 'del-btn';
        del.addEventListener('click', () => {
            tasks.splice(idx, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(del);
        taskList.appendChild(li);
    });
}

addTaskBtn.addEventListener('click', () => {
    const val = taskInput.value.trim();
    if (!val) return;

    const exists = tasks.some(t => t.text.toLowerCase() === val.toLowerCase());
    if (exists) {
        alert('Tugas sudah ada!');
        return;
    }

    tasks.push({ text: val, done: false });
    taskInput.value = '';
    saveTasks();
    renderTasks();
});
renderTasks();

const linkName = document.getElementById('linkName');
const linkUrl = document.getElementById('linkUrl');
const addLinkBtn = document.getElementById('addLink');
const linksContainer = document.getElementById('linksContainer');
let links = JSON.parse(localStorage.getItem('links')) || [];

function saveLinks() {
    localStorage.setItem('links', JSON.stringify(links));
}

function renderLinks() {
    linksContainer.innerHTML = '';
    links.forEach(l => {
        const a = document.createElement('a');
        a.href = l.url;
        a.textContent = l.name;
        a.className = 'link-item';
        a.target = '_blank';
        linksContainer.appendChild(a);
    });
}

addLinkBtn.addEventListener('click', () => {
    const name = linkName.value.trim();
    let url = linkUrl.value.trim();
    if (name && url) {
        if (!url.startsWith('http')) url = 'https://' + url;
        links.push({ name, url });
        linkName.value = '';
        linkUrl.value = '';
        saveLinks();
        renderLinks();
    }
});
renderLinks();