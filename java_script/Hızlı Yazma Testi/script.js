const ornekMetinDiv = document.getElementById('ornek-metin');
const yaziAlani = document.getElementById('yazi-alani');
const sureElemani = document.getElementById('sure');
const hataElemani = document.getElementById('hata-sayisi');

// Test Cümleleri
const cumleler = [
    "Bugün hava çok güzel ve kod yazmak için harika bir gün.",
    "JavaScript öğrenmek sabır ve pratik gerektiren bir süreçtir.",
    "Büyük projeler küçük adımlarla başlar asla pes etme.",
    "Teknoloji dünyası her geçen gün hızla değişiyor ve gelişiyor."
];

let zamanlayici;
let saniye = 0;
let testBasladi = false;

function testiBaslat() {
    const rastgeleSayi = Math.floor(Math.random() * cumleler.length);
    ornekMetinDiv.innerHTML = ''; // Temizle
    
    // Her harfi ayrı bir <span> içine koyuyoruz ki renklerini değiştirebilelim
    cumleler[rastgeleSayi].split('').forEach(karakter => {
        const span = document.createElement('span');
        span.innerText = karakter;
        ornekMetinDiv.appendChild(span);
    });

    // Resetle
    yaziAlani.value = '';
    yaziAlani.disabled = false;
    yaziAlani.focus();
    saniye = 0;
    sureElemani.innerText = 0;
    hataElemani.innerText = 0;
    testBasladi = false;
    clearInterval(zamanlayici);
}

yaziAlani.addEventListener('input', () => {
    if (!testBasladi) {
        testBasladi = true;
        zamanlayici = setInterval(() => {
            saniye++;
            sureElemani.innerText = saniye;
        }, 1000);
    }

    const harfler = ornekMetinDiv.querySelectorAll('span'); 
    const girilenYazi = yaziAlani.value.split(''); 
    let hata = 0;

    harfler.forEach((span, index) => {
        const girilenHarf = girilenYazi[index];

        if (girilenHarf == null) {
            // Henüz yazılmamış
            span.classList.remove('dogru', 'yanlis');
            span.style.color = '#555';
        } else if (girilenHarf === span.innerText) {
            // Doğru yazıldı
            span.classList.add('dogru');
            span.classList.remove('yanlis');
            span.style.color = 'green';
        } else {
            // Yanlış yazıldı
            span.classList.add('yanlis');
            span.classList.remove('dogru');
            hata++;
        }
    });
    
    hataElemani.innerText = hata;

    // Hepsi doğruysa bitir
    if (girilenYazi.length === harfler.length && hata === 0) {
        clearInterval(zamanlayici);
        yaziAlani.disabled = true;
        alert(`Tebrikler! ${saniye} saniyede bitirdin.`);
    }
});

testiBaslat();