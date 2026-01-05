function tasKagitMakas(kullaniciSecimi) {
    const secenekler = ['taş', 'kağıt', 'makas'];
  
    if (!secenekler.includes(kullaniciSecimi)) {
      return 'Geçersiz kullanıcı seçimi! "taş", "kağıt" veya "makas" olmalı.';
    }
  
    const rastgeleSayi = Math.floor(Math.random() * 3);
    const bilgisayar = secenekler[rastgeleSayi];
  
    
    let sonuc = `Senin seçimin: ${kullaniciSecimi}. Bilgisayarın seçimi: ${bilgisayar}. `;
  
    if (kullaniciSecimi === bilgisayar) {
      sonuc += 'Beraberlik!';
    } else if (
      (kullaniciSecimi === 'taş' && bilgisayar === 'makas') ||
      (kullaniciSecimi === 'kağıt' && bilgisayar === 'taş') ||
      (kullaniciSecimi === 'makas' && bilgisayar === 'kağıt')
    ) {
      sonuc += 'Kazandın! 🎉';
    } else {
      sonuc += 'Kaybettin! 😢';
    }
  
    return sonuc;
  }
  
 
  let kullaniciSkor = 0;
  let bilgisayarSkor = 0;
  let oyunSayisi = 0;
  
  function oyunOyna(kullaniciSecimi) {
    oyunSayisi++;
    
    const secenekler = ['taş', 'kağıt', 'makas'];
    const rastgeleSayi = Math.floor(Math.random() * 3);
    const bilgisayarSecimi = secenekler[rastgeleSayi];
    
    document.getElementById('kullanici-secim').textContent = getEmoji(kullaniciSecimi);
    document.getElementById('bilgisayar-secim').textContent = getEmoji(bilgisayarSecimi);
    
  
    let sonuc = '';
    if (kullaniciSecimi === bilgisayarSecimi) {
      sonuc = 'Beraberlik! 🤝';
    } else if (
      (kullaniciSecimi === 'taş' && bilgisayarSecimi === 'makas') ||
      (kullaniciSecimi === 'kağıt' && bilgisayarSecimi === 'taş') ||
      (kullaniciSecimi === 'makas' && bilgisayarSecimi === 'kağıt')
    ) {
      sonuc = 'Kazandın! 🎉';
      kullaniciSkor++;
    } else {
      sonuc = 'Kaybettin! 😢';
      bilgisayarSkor++;
    }
    
    
    document.getElementById('sonuc').textContent = sonuc;
    document.getElementById('kullanici-skor').textContent = kullaniciSkor;
    document.getElementById('bilgisayar-skor').textContent = bilgisayarSkor;
    document.getElementById('oyun-sayisi').textContent = oyunSayisi;
    
    
    const tarih = new Date().toLocaleTimeString('tr-TR');
    const gecmisItem = document.createElement('div');
    gecmisItem.className = 'gecmis-item';
    gecmisItem.innerHTML = `
      <span>${tarih}</span>
      <span>${getEmoji(kullaniciSecimi)} vs ${getEmoji(bilgisayarSecimi)}</span>
      <span>${sonuc}</span>
    `;
    document.getElementById('oyun-gecmisi').prepend(gecmisItem);
  }
  
  function getEmoji(secim) {
    const emojiMap = {
      'taş': '✊',
      'kağıt': '✋',
      'makas': '✌️'
    };
    return emojiMap[secim];
  }
  
  function sifirla() {
    kullaniciSkor = 0;
    bilgisayarSkor = 0;
    oyunSayisi = 0;
    
    document.getElementById('kullanici-skor').textContent = '0';
    document.getElementById('bilgisayar-skor').textContent = '0';
    document.getElementById('oyun-sayisi').textContent = '0';
    document.getElementById('sonuc').textContent = 'Bir seçim yap!';
    document.getElementById('kullanici-secim').textContent = '❓';
    document.getElementById('bilgisayar-secim').textContent = '❓';
    document.getElementById('oyun-gecmisi').innerHTML = '';
  }
  
  
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = tasKagitMakas;
  }