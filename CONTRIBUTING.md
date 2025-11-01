# Katkıda Bulunma Rehberi

Bu projeye katkıda bulunmak istediğiniz için teşekkürler! Lütfen aşağıdaki adımları izleyin.

## 🚀 Başlamadan Önce

1. Projeyi fork edin
2. Depoyu klonlayın
3. Yeni bir branch oluşturun: `git checkout -b feature/your-feature-name`

## 📝 Kod Standartları

### Dosya Yapısı
- Bileşenler `src/components/` dizininde
- Servisler `src/services/` dizininde
- Ekranlar `src/screens/` dizininde

### Adlandırma Kuralları
- Bileşenler: PascalCase (örn: `AudioRecorder.js`)
- Fonksiyonlar: camelCase (örn: `handleRecordingComplete`)
- Sabitler: UPPER_SNAKE_CASE (örn: `API_KEY`)

### Kod Stili
- 2 boşluk indentation
- Semicolon kullanın
- Tek tırnak yerine çift tırnak kullanın
- Açıklayıcı değişken adları kullanın

## 🧪 Test Etme

Değişikliklerinizi test etmeden önce:

```bash
# Bağımlılıkları yükleyin
npm install

# Uygulamayı başlatın
npm start

# Android emülatöründe test edin
npm run android
```

## 📤 Pull Request Süreci

1. Değişikliklerinizi commit edin:
```bash
git commit -m "feat: açıklayıcı mesaj"
```

2. Branch'inizi push edin:
```bash
git push origin feature/your-feature-name
```

3. GitHub'da Pull Request oluşturun
4. PR açıklamasında:
   - Yaptığınız değişiklikleri açıklayın
   - İlgili issue'ları referans verin
   - Test ettiğiniz cihazları belirtin

## 🐛 Bug Raporlama

Bug bulduğunuzda:

1. GitHub Issues'de yeni bir issue açın
2. Başlık: `[BUG] Kısa açıklama`
3. Açıklama:
   - Hatanın nasıl oluştuğunu adım adım açıklayın
   - Beklenen davranış
   - Gerçek davranış
   - Cihaz ve OS bilgisi
   - Hata mesajı/screenshot

## ✨ Yeni Özellik Önerme

Yeni özellik önermek için:

1. GitHub Issues'de yeni bir issue açın
2. Başlık: `[FEATURE] Kısa açıklama`
3. Açıklama:
   - Özelliğin amacı
   - Nasıl çalışması gerektiği
   - Olası kullanım senaryoları

## 📚 Dokümantasyon

Kod değişiklikleriniz için:
- Fonksiyonlara JSDoc yorumları ekleyin
- Karmaşık mantığı açıklayın
- README'yi güncelleyin (gerekirse)

## 🔄 Commit Mesajları

Commit mesajları şu formatta olmalıdır:

```
type(scope): subject

body

footer
```

**Types**:
- `feat`: Yeni özellik
- `fix`: Bug düzeltme
- `docs`: Dokümantasyon
- `style`: Kod stili
- `refactor`: Kod yeniden düzenleme
- `test`: Test ekleme
- `chore`: Diğer değişiklikler

**Örnek**:
```
feat(avatar): HeyGen API entegrasyonu

- Video oluşturma fonksiyonu eklendi
- Durum kontrol mekanizması eklendi
- Hata yönetimi iyileştirildi

Closes #123
```

## 📋 Kontrol Listesi

PR göndermeden önce:

- [ ] Kodunuz çalışıyor mu?
- [ ] Testler geçiyor mu?
- [ ] Linting hataları var mı?
- [ ] Dokümantasyon güncellenmiş mi?
- [ ] Commit mesajları açıklayıcı mı?
- [ ] Gereksiz console.log'lar kaldırıldı mı?

## 🎯 Geliştirme Hedefleri

Gelecek sürümlerde planlanmış özellikler:

- [ ] Birden fazla avatar seçeneği
- [ ] Video indirme özelliği
- [ ] Geçmiş videoları kaydetme
- [ ] Farklı diller desteği
- [ ] Offline mod
- [ ] Kullanıcı profili

## 📞 Sorular?

Sorularınız varsa:
- GitHub Discussions'da soru açın
- Mevcut issues'leri kontrol edin
- README'yi okuyun

---

Katkılarınız için teşekkürler! 🙏

