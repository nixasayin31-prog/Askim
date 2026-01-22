// game.js
let score = 0;
let lives = 5;
let gameActive = false;
let gameSpeed = 3.5;

// Nisa için her can gittiğinde çıkacak mesajlar
const missMessages = [
    "Olsun sevgilim, bir kalp kaçtı ama benim kalbim hala sende. 💙",
    "Üzülme Nisa'm, senin gülüşün yeter. ❄️",
    "Gökten düşen hiçbir şey senin kadar parlak değil... ✨",
    "Canın sağ olsun inci tanem, toplamaya devam! 🌊",
    "Her düşen kalp, sana olan sevgimin bir damlası olsun. 💎"
];

const finalMessage = "Tüm kalpler toplansa da senin bir tek gülüşün etmez Nisa. Seni çok seviyorum! ❤️";

function startGame() {
    score = 0;
    lives = 5;
    gameActive = true;
    gameSpeed = 3.5;
    
    document.getElementById('game-container').style.display = 'block';
    document.getElementById('game-over-overlay').style.display = 'none';
    document.getElementById('start-btn').style.display = 'none';
    updateUI();
    spawnItem();
}

function updateUI() {
    document.getElementById('score').innerText = "Puan: " + score;
    document.getElementById('lives').innerText = "Can: " + "❤️".repeat(lives);
}

// --- MOBİL VE MASAÜSTÜ KONTROLLERİ ---
const container = document.getElementById('game-container');
const basket = document.getElementById('basket');

// Ortak Hareket Fonksiyonu
function moveHandler(clientX) {
    if (!gameActive) return;
    const rect = container.getBoundingClientRect();
    
    // Sepetin merkezini parmağın/mouse'un olduğu yere getir
    let x = clientX - rect.left - (basket.offsetWidth / 2);

    // Sınırları koru (Dışarı çıkmasın)
    if (x < 0) x = 0;
    if (x > rect.width - basket.offsetWidth) x = rect.width - basket.offsetWidth;
    
    basket.style.left = x + 'px';
}

// Fare Hareketi
container.addEventListener('mousemove', (e) => {
    moveHandler(e.clientX);
});

// Dokunmatik (Mobil) Hareket
container.addEventListener('touchmove', (e) => {
    // Sayfanın aşağı kaymasını engelle (Oyun oynarken sayfa oynamasın)
    if (e.cancelable) e.preventDefault(); 
    moveHandler(e.touches[0].clientX);
}, { passive: false });

// --- OYUN MANTIĞI ---
function spawnItem() {
    if (!gameActive) return;

    const item = document.createElement('div');
    item.className = 'falling-item';
    const items = ['💙', '❄️', '💎', '🌊', '✨', '🧊'];
    item.innerHTML = items[Math.floor(Math.random() * items.length)];
    
    item.style.left = Math.random() * (container.clientWidth - 40) + 'px';
    item.style.top = '-50px';
    container.appendChild(item);

    let pos = -50;
    const interval = setInterval(() => {
        if (!gameActive) {
            clearInterval(interval);
            item.remove();
            return;
        }

        pos += gameSpeed;
        item.style.top = pos + 'px';

        const basketRect = basket.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();

        // Daha hassas çarpışma testi (Kutu bazlı)
        if (
            itemRect.bottom >= basketRect.top &&
            itemRect.top <= basketRect.bottom &&
            itemRect.right >= basketRect.left &&
            itemRect.left <= basketRect.right
        ) {
            score += 10;
            if (score % 100 === 0) gameSpeed += 0.5;
            updateUI();
            item.remove();
            clearInterval(interval);
        }

        // Kaçırma Kontrolü
        if (pos > container.clientHeight) {
            lives--;
            updateUI();
            item.remove();
            clearInterval(interval);
            
            if (lives <= 0) {
                gameOver();
            }
        }
    }, 20);

    // Yeni kalp gelme süresi
    setTimeout(spawnItem, Math.max(400, 1100 - (score * 1.5)));
}

function gameOver() {
    gameActive = false;
    const overlay = document.getElementById('game-over-overlay');
    const msgLabel = document.getElementById('game-message-overlay');
    const scoreLabel = document.getElementById('final-score');

    overlay.style.display = 'flex';
    msgLabel.innerText = finalMessage; 
    scoreLabel.innerText = "Nisa'nın Topladığı Puan: " + score;
    
    const startBtn = document.getElementById('start-btn');
    startBtn.style.display = 'inline-block';
    startBtn.innerText = "Yeniden Dene ❤️";
}
