const urunler = [
    { id: 1, isim: "Mekanik Klavye", fiyat: 1250, resim: "https://cdn-icons-png.flaticon.com/512/9818/9818329.png" },
    { id: 2, isim: "Oyuncu Mouse", fiyat: 850, resim: "https://cdn-icons-png.flaticon.com/512/5220/5220303.png" },
    { id: 3, isim: "Laptop Standı", fiyat: 400, resim: "https://cdn-icons-png.flaticon.com/512/2888/2888686.png" },
    { id: 4, isim: "USB Hub", fiyat: 300, resim: "https://cdn-icons-png.flaticon.com/512/3474/3474362.png" },
    { id: 5, isim: "Monitör", fiyat: 4500, resim: "https://cdn-icons-png.flaticon.com/512/3474/3474309.png" }
];

let sepet = JSON.parse(localStorage.getItem('sepetim')) || [];

//  ELEMENT SEÇİMLERİ 
const urunListesiDom = document.getElementById('urun-listesi');
const sepetListesiDom = document.getElementById('sepet-listesi');
const toplamFiyatDom = document.getElementById('toplam-fiyat');
const sepetAdetDom = document.getElementById('sepet-adet');

//  ÜRÜNLERİ LİSTELE 
function urunleriGoster() {
    urunListesiDom.innerHTML = "";
    urunler.forEach(urun => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `
            <img src="${urun.resim}" alt="${urun.isim}">
            <h3>${urun.isim}</h3>
            <p class="price">${urun.fiyat} TL</p>
            <button onclick="sepeteEkle(${urun.id})">Sepete Ekle</button>
        `;
        urunListesiDom.appendChild(div);
    });
}

//  SEPET İŞLEMLERİ 
function sepeteEkle(id) {
    const urun = urunler.find(u => u.id === id);
    const sepettekiUrun = sepet.find(item => item.id === id);

    if (sepettekiUrun) {
        sepettekiUrun.adet++;
    } else {
        sepet.push({ ...urun, adet: 1 });
    }
    
    kaydetVeGuncelle();
}

function adetAzalt(id) {
    const urun = sepet.find(item => item.id === id);
    if(urun.adet > 1){
        urun.adet--;
    } else {
        sepet = sepet.filter(item => item.id !== id);
    }
    kaydetVeGuncelle();
}

function sepetiBosalt() {
    sepet = [];
    kaydetVeGuncelle();
}

function kaydetVeGuncelle() {
    localStorage.setItem('sepetim', JSON.stringify(sepet));
    
    sepetiCiz();
}

function sepetiCiz() {
    sepetListesiDom.innerHTML = "";
    let toplamTutar = 0;
    let toplamAdet = 0;

    if (sepet.length === 0) {
        sepetListesiDom.innerHTML = "<p>Sepetiniz boş.</p>";
    } else {
        sepet.forEach(item => {
            toplamTutar += item.fiyat * item.adet;
            toplamAdet += item.adet;

            const div = document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML = `
                <div>
                    <strong>${item.isim}</strong> <br>
                    <small>${item.fiyat} TL x ${item.adet}</small>
                </div>
                <div>
                    <strong style="color:#d81b60">${item.fiyat * item.adet} TL</strong>
                    <button class="remove-btn" onclick="adetAzalt(${item.id})">-</button>
                </div>
            `;
            sepetListesiDom.appendChild(div);
        });
    }

    toplamFiyatDom.innerText = toplamTutar.toLocaleString('tr-TR');
    sepetAdetDom.innerText = toplamAdet;
}

urunleriGoster();
sepetiCiz();