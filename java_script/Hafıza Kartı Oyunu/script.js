const oyunAlani = document.getElementById('oyun-alani');
const skorElemani = document.getElementById('skor');

// Kartlarımız (Her birinden 2 tane var)
const emojiler = ['🍕', '🍕', '🚀', '🚀', '🐱', '🐱', '🌵', '🌵', '💎', '💎', '🎸', '🎸', '🍦', '🍦', '🎈', '🎈'];

let acilanKartlar = [];
let skor = 0;
let kilitli = false; 

function oyunuBaslat() {
    oyunAlani.innerHTML = '';
    skor = 0;
    skorElemani.innerText = skor;
    acilanKartlar = [];
    
    emojiler.sort(() => 0.5 - Math.random());

    // Kartları Ekrana Diz
    emojiler.forEach(emoji => {
        const kart = document.createElement('div');
        kart.classList.add('kart');
        kart.dataset.deger = emoji; // Emojiyi gizli bir veri olarak karta gömüyoruz
        kart.innerText = '?'; // Başlangıçta arkası dönük
        kart.addEventListener('click', kartAc);
        oyunAlani.appendChild(kart);
    });
}

function kartAc() {
    // Kilitliyse veya zaten açıksa işlem yapma
    if (kilitli || this.classList.contains('acik')) return;

    // Kartı aç (Görseli değiştir ve class ekle)
    this.classList.add('acik');
    this.innerText = this.dataset.deger;
    acilanKartlar.push(this);

    // 2 kart açıldıysa kontrol et
    if (acilanKartlar.length === 2) {
        kontrolEt();
    }
}

function kontrolEt() {
    kilitli = true; // Başka karta tıklamayı engelle
    const [kart1, kart2] = acilanKartlar;

    if (kart1.dataset.deger === kart2.dataset.deger) {
        // EŞLEŞTİ!
        kart1.classList.add('eslesti');
        kart2.classList.add('eslesti');
        skor += 10;
        skorElemani.innerText = skor;
        acilanKartlar = [];
        kilitli = false; // Kilidi aç
    } else {
        // EŞLEŞMEDİ!
        // 1 saniye bekle sonra kartları geri kapat
        setTimeout(() => {
            kart1.classList.remove('acik');
            kart2.classList.remove('acik');
            kart1.innerText = '?';
            kart2.innerText = '?';
            acilanKartlar = [];
            kilitli = false; // Kilidi aç
        }, 1000);
    }
}

// Sayfa açılınca oyunu başlat
oyunuBaslat();