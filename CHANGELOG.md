# Changelog

Tüm önemli değişiklikler bu dosyada belirtilecektir.

Biçim [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) ve
[Semantic Versioning](https://semver.org/spec/v2.0.0.html) kurallarına uyar.

## [1.0.0] - 2025-10-27

### ✨ Eklenen Özellikler

#### HeyGen Avatar Video Oluşturma
- Video oluşturma API entegrasyonu
- Gerçek zamanlı video durumu takibi
- Video thumbnail ve URL gösterimi
- Oluşturulan videoları açma özelliği
- Video sıfırlama seçeneği

#### ElevenLabs Speech-to-Text
- Ses kaydı bileşeni
- Türkçe konuşmayı metne çevirme
- Otomatik metin-video oluşturma akışı
- Ses kaydı süresi gösterimi
- Ses kaydı izni yönetimi

#### Kullanıcı Arayüzü
- Ana sayfa (HomeScreen)
- Avatar video oluşturma ekranı (AvatarScreen)
- Ses kaydı bileşeni (AudioRecorder)
- Durum ve hata mesajları
- Yükleme göstergeleri

#### Teknik Altyapı
- React Native + Expo SDK 48
- React Navigation entegrasyonu
- Ortam değişkenleri yönetimi
- Hata yönetimi ve validasyon
- Async/await tabanlı API çağrıları

### 🔧 Teknik Detaylar

- **Framework**: React Native (Expo SDK 48)
- **Navigasyon**: React Navigation (Native Stack)
- **API'ler**: HeyGen, ElevenLabs
- **Ses İşleme**: expo-av
- **Dosya Sistemi**: expo-file-system
- **HTTP İstekleri**: fetch API

### 📦 Bağımlılıklar

```json
{
  "react": "18.2.0",
  "react-native": "0.71.14",
  "expo": "~48.0.0",
  "react-navigation": "^6.0.0",
  "expo-av": "~13.2.1",
  "expo-file-system": "~15.2.2",
  "expo-permissions": "~14.1.1",
  "react-native-dotenv": "^3.3.1"
}
```

### 🐛 Düzeltilen Sorunlar

- Babel plugin uyumsuzluğu düzeltildi
- expo-constants eksikliği giderildi
- Versiyon uyumsuzlukları çözüldü
- Network hataları düzeltildi
- FormData React Native uyumluluğu sağlandı

### 📝 Dokümantasyon

- README.md - Proje tanıtımı ve kullanım rehberi
- ARCHITECTURE.md - Teknik mimari ve tasarım
- CONTRIBUTING.md - Katkıda bulunma rehberi
- CHANGELOG.md - Sürüm geçmişi
- .env.example - Ortam değişkenleri şablonu

### 🎯 Bilinen Sınırlamalar

- Maksimum metin uzunluğu: 500 karakter
- Video işleme süresi: 2-5 dakika
- Kontrol aralığı: 5 saniye
- Maksimum bekleme süresi: ~8 dakika
- Sadece Türkçe dil desteği

### 🚀 Gelecek Sürümler İçin Planlanan Özellikler

- [ ] Birden fazla avatar seçeneği
- [ ] Video indirme özelliği
- [ ] Geçmiş videoları kaydetme
- [ ] Farklı diller desteği
- [ ] Offline mod
- [ ] Kullanıcı profili
- [ ] Video düzenleme araçları
- [ ] Sosyal medya paylaşımı
- [ ] Batch video oluşturma
- [ ] Özel avatar oluşturma

---

## Sürüm Numaralandırması

- **MAJOR**: Uyumsuz API değişiklikleri
- **MINOR**: Geriye uyumlu yeni özellikler
- **PATCH**: Geriye uyumlu hata düzeltmeleri

## Katkıda Bulunanlar

- Augment Agent - Geliştirici

## Lisans

MIT License - Detaylar için LICENSE dosyasına bakın

---

**Son Güncelleme**: 2025-10-27

