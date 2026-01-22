let score = 0;
let lives = 5;
let gameActive = false;
let gameSpeed = 3.5;

// Kalp kaçtığında çıkacak hoş sözler
const missMessages = [
    "Olsun sevgilim, bir kalp kaçtı ama benim kalbim hala sende. 💙",
    "Üzülme Nisa'm, senin gülüşün yeter. ❄️",
    "Gökten düşen hiçbir şey senin kadar parlak değil... ✨",
    "Canın sağ olsun inci tanem, biz toplamaya devam edelim. 🌊",
    "Her düşen kalp, sana olan sevgimin bir damlası olsun. 💎"
];

// Oyun bittiğinde çıkacak final mesajı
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

function spawnItem() {
    if (!gameActive) return;

    const item = document.createElement('div');
    item.className = 'falling-item';
    
    // Mavi tonlarında karışık objeler: Kalpler, Kar Taneleri, Elmaslar
    const items = ['💙', '❄️', '💎', '🌊', '✨', '🧊'];
    item.innerHTML = items[Math.floor(Math.random() * items.length)];
    
    const container = document.getElementById('game-container');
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

        const basket = document.getElementById('basket');
        const basketX = parseInt(basket.style.left || (container.clientWidth/2 - 25));
        const itemX = parseInt(item.style.left);

        // Yakalama Kontrolü
        if (pos > 320 && pos < 370 && itemX > basketX - 35 && itemX < basketX + 45) {
            score += 10;
            if (score % 100 === 0) gameSpeed += 0.5; // Her 100 puanda hızlan
            updateUI();
            item.remove();
            clearInterval(interval);
        }

        // Kaçırma Kontrolü
        if (pos > 400) {
            lives--;
            updateUI();
            item.remove();
            clearInterval(interval);
            
            if (lives > 0) {
                // Her kalp kaçtığında ekrana kısa bir mesaj çıkarabiliriz (isteğe bağlı)
                // Şimdilik sadece oyun bitince büyük mesaj çıkacak şekilde ayarladım
            } else {
                showGameOver();
            }
        }
    }, 20);

    // Yeni obje yaratma hızı
    setTimeout(spawnItem, Math.max(450, 1100 - (score * 1.5)));
}

// Mobil ve Masaüstü Kontrolleri
const container = document.getElementById('game-container');

// Mouse Hareketi
container.addEventListener('mousemove', (e) => {
    moveHandler(e.clientX);
});

// Dokunmatik (Mobil) Hareketi
container.addEventListener('touchmove', (e) => {
    e.preventDefault(); // Sayfanın kaymasını engelle
    moveHandler(e.touches[0].clientX);
}, { passive: false });

function moveHandler(clientX) {
    if (!gameActive) return;
    const rect = container.getBoundingClientRect();
    const basket = document.getElementById('basket');
    let x = clientX - rect.left - 25;

    if (x < 0) x = 0;
    if (x > rect.width - 50) x = rect.width - 50;
    
    basket.style.left = x + 'px';
}

function showGameOver() {
    gameActive = false;
    const overlay = document.getElementById('game-over-overlay');
    const msgLabel = document.getElementById('game-message-overlay');
    const scoreLabel = document.getElementById('final-score');

    overlay.style.display = 'flex';
    // Rastgele bir "kaçırma" sözü seç veya final sözünü göster
    msgLabel.innerText = finalMessage; 
    scoreLabel.innerText = "Nisa'nın Topladığı Mavi Umutlar: " + score;
    
    document.getElementById('start-btn').style.display = 'inline-block';
    document.getElementById('start-btn').innerText = "Nisa İçin Tekrar Başlat";
}