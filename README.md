# 🎮 Taş Kağıt Makas Oyunu

Kullanıcı ve bilgisayar arasında interaktif klasik Taş-Kağıt-Makas oyunu.

## 🎯 Özellikler

- ✅ Kullanıcı vs Bilgisayar modu
- ✅ Rastgele bilgisayar seçimi
- ✅ Skor takibi
- ✅ Oyun geçmişi
- ✅ Responsive tasarım
- ✅ Emoji desteği
- ✅ Animasyonlu butonlar

## 📖 Oyun Kuralları

- ✊ **Taş**, makası yener
- ✋ **Kağıt**, taşı yener
- ✌️ **Makas**, kağıdı yener

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/KULLANICI_ADINIZ/tas-kagit-makas-oyunu-0102.git
```

2. Proje klasörüne gidin:
```bash
cd tas-kagit-makas-oyunu-0102
```

3. `index.html` dosyasını tarayıcınızda açın

## 💻 Kullanım

### Tarayıcıda:
1. `index.html` dosyasını çift tıklayın
2. Taş, Kağıt veya Makas butonuna tıklayın
3. Bilgisayar otomatik seçim yapacak
4. Sonuç ekranda görünecek

### Node.js'te (Fonksiyon Olarak):
```javascript
const tasKagitMakas = require('./script.js');

console.log(tasKagitMakas('taş'));
console.log(tasKagitMakas('kağıt'));
console.log(tasKagitMakas('makas'));
```

## 📁 Proje Yapısı
```
tas-kagit-makas-oyunu/
├── index.html      # Ana HTML dosyası
├── script.js       # JavaScript oyun mantığı
├── style.css       # Stil dosyası
├── README.md       # Proje dokümantasyonu
├── .gitignore      # Git ignore dosyası
└── LICENSE         # Lisans dosyası
```

## 🎨 Ekran Görüntüleri

### Ana Ekran
- Skor tablosu (Sen | Oyun Sayısı | Bilgisayar)
- Oyun alanı (Seçimler)
- Seçim butonları
- Oyun kuralları
- Oyun geçmişi

## 🔧 Teknolojiler

- HTML5
- CSS3
- JavaScript (Vanilla)

## 📝 Fonksiyon Kullanımı

### `tasKagitMakas(kullaniciSecimi)`

**Parametreler:**
- `kullaniciSecimi` (string): 'taş', 'kağıt' veya 'makas'

**Dönüş Değeri:**
- (string): Oyun sonucu mesajı

**Örnek:**
```javascript
tasKagitMakas('taş');
```

## 🎮 Özellikler

### Skor Takibi
- Kullanıcı skoru
- Bilgisayar skoru
- Toplam oyun sayısı

### Oyun Geçmişi
- Her oyunun zamanı
- Seçimler
- Sonuç

### Responsive Tasarım
- Mobil uyumlu
- Tablet uyumlu
- Desktop uyumlu

## 🐛 Hata Ayıklama

**Geçersiz seçim:**
```javascript
tasKagitMakas('test');
```

## 🤝 Katkıda Bulunma

1. Bu depoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**İsminiz**
- GitHub: [@kullanici-adiniz](https://github.com/kullanici-adiniz)

## 🌟 Teşekkürler

Bu projeyi beğendiyseniz ⭐ vermeyi unutmayın!

---

**Not:** Bu proje eğitim ve eğlence amaçlı geliştirilmiştir.
```

---

### **5. .gitignore**
```
# Node modules
node_modules/

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log

# Test files
test/
*.test.js
```

---

### **6. LICENSE**
```
MIT License

Copyright (c) 2025 İsminiz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.