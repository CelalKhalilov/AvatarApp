# 🎬 Avatar App - AI Destekli İngilizce Öğrenme ve Avatar Video Oluşturma

HeyGen ve ElevenLabs API'leri ile güçlendirilmiş, yapay zeka destekli İngilizce öğrenme ve avatar video oluşturma platformu. Maria ile interaktif İngilizce pratik yapın ve kendi avatar videolarınızı oluşturun!

## 📋 İçindekiler

- [Özellikler](#özellikler)
- [Teknoloji Stack](#teknoloji-stack)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [Proje Yapısı](#proje-yapısı)
- [API Entegrasyonları](#api-entegrasyonları)
- [Ortam Değişkenleri](#ortam-değişkenleri)
- [Özellik Detayları](#özellik-detayları)

## ✨ Özellikler

### 👩‍🏫 Maria ile İngilizce Öğrenme
- **5 İngilizce Cümle**: Günlük hayatta kullanılan pratik cümleler
- **Video Gösterimi**: Her cümle için Maria avatar videosu
- **İnteraktif Navigasyon**: Ok butonları ile cümleler arasında gezinme
- **Video Oynatma**: "Maria Okusun" butonu ile cümleleri dinleme
- **Pratik Yapma Modu**:
  - 🎤 Ses kaydı ile cümleyi söyleme
  - 🎯 Otomatik telaffuz analizi
  - 📊 Doğruluk oranı hesaplama (%0-100)
  - 📝 Kelime bazında karşılaştırma
  - 💬 Akıllı geri bildirim sistemi
  - 🔄 Tekrar deneme özelliği

### 🎥 HeyGen Avatar Video Oluşturma
- Metin veya ses kaydı ile avatar videosu oluşturma
- Gerçek zamanlı video işleme durumu takibi
- Video thumbnail ve URL gösterimi
- Oluşturulan videoları açma ve yönetme
- Manuel "Avatar Oluştur" butonu ile kontrollü oluşturma

### 🎙️ ElevenLabs Speech-to-Text (Çoklu Dil Desteği)
- **99 Dil Desteği**: Otomatik dil algılama
- **Türkçe ve İngilizce**: Mükemmel doğruluk oranı
- Ses kaydı yapma ve metne çevirme
- Ses kaydı süresi gösterimi
- Scribe v1 model ile yüksek doğruluk

### 🔄 Entegre İş Akışları
- **İngilizce Öğrenme**: Cümle seç → Pratik yap → Analiz gör → Geliştir
- **Avatar Oluşturma**: Ses kaydet → Metne çevir → Manuel oluştur
- **Metin Girişi**: Metin yaz → Avatar oluştur
- Hata yönetimi ve kullanıcı bildirimleri

## 🛠️ Teknoloji Stack

### Frontend
- **React Native** - Mobil uygulama framework'ü
- **Expo SDK 48** - React Native geliştirme platformu
- **React Navigation** - Ekran navigasyonu

### API Entegrasyonları
- **HeyGen API** - Avatar video oluşturma
- **ElevenLabs API** - Speech-to-Text (Ses tanıma)

### Paketler
- `axios` - HTTP istekleri
- `expo-av` - Ses kaydı, video oynatma
- `expo-file-system` - Dosya sistemi işlemleri
- `expo-permissions` - İzin yönetimi
- `react-native-dotenv` - Ortam değişkenleri

### Algoritmalar
- **Levenshtein Distance** - Metin benzerlik hesaplama
- **Text Normalization** - Metin karşılaştırma için normalizasyon
- **Word Comparison** - Kelime bazında analiz

## 📦 Kurulum

### Ön Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn
- Expo CLI
- Android Emulator veya iOS Simulator

### Adımlar

1. **Depoyu klonlayın**
```bash
git clone <repository-url>
cd AvatarApp
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Ortam değişkenlerini ayarlayın**
```bash
# .env dosyasını oluşturun
cp .env.example .env
```

4. **API anahtarlarını ekleyin**
`.env` dosyasını düzenleyin ve aşağıdakileri ekleyin:
```
HEYGEN_API_KEY=your_heygen_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

5. **Uygulamayı başlatın**
```bash
npm start
```

6. **Android emülatöründe açın**
```bash
# Terminal'de 'a' tuşuna basın veya:
npm run android
```

## 🚀 Kullanım

### Ana Sayfa
1. Uygulamayı açın
2. "🎬 Avatar Uygulamasını Aç" butonuna tıklayın

---

## 👩‍🏫 Maria ile İngilizce Öğrenme

### Cümle Dinleme ve Gezinme
```
1. Maria bölümünde 5 İngilizce cümleden birini görürsünüz
2. ← → ok butonları ile cümleler arasında gezinin
3. "▶ Maria Okusun" butonuna tıklayarak cümleyi dinleyin
4. Video oynarken "⏸ Maria Duraklatın" ile duraklatabilirsiniz
```

### Pratik Yapma Modu 🎯
```
1. Bir cümle seçin (örn: "I am a student at Samsun University.")
2. "🎤 Pratik Yap" butonuna tıklayın
3. Pratik modu açılır:
   ┌─────────────────────────────────────┐
   │   🎯 Pratik Modu              ✕     │
   ├─────────────────────────────────────┤
   │ Aşağıdaki cümleyi İngilizce olarak  │
   │ söyleyin:                           │
   │                                     │
   │ ┌─────────────────────────────────┐ │
   │ │ I am a student at Samsun Univ. │ │
   │ └─────────────────────────────────┘ │
   └─────────────────────────────────────┘

4. Mikrofon butonuna basın ve cümleyi söyleyin
5. Ses kaydı otomatik olarak analiz edilir
6. Sonuç ekranında görürsünüz:
   - 🎯 Doğruluk Oranı (örn: 96.5%)
   - 📊 Kelime İstatistikleri (Doğru/Yanlış/Toplam)
   - 📝 Karşılaştırma (Beklenen vs Söylediğiniz)
   - 💬 Geri Bildirim Mesajı
7. "🔄 Tekrar Dene" ile tekrar deneyin
8. "✓ Tamamla" ile pratik modundan çıkın
```

### Geri Bildirim Seviyeleri
| Doğruluk | Emoji | Başlık | Mesaj |
|----------|-------|--------|-------|
| 95-100% | 🎉 | Mükemmel! | Telaffuzunuz harika! |
| 85-94% | ✨ | Çok İyi! | Harika gidiyorsunuz! |
| 70-84% | 👍 | İyi! | İyi bir başlangıç! |
| 50-69% | 💪 | Devam Edin! | Pratik yapmaya devam edin. |
| 0-49% | 🔄 | Tekrar Deneyin | Cümleyi tekrar dinleyin. |

### İngilizce Cümleler
1. **"I am a student at Samsun University."** - Kendini tanıtma
2. **"Let's grab a coffee after class."** - Sosyal davet
3. **"I have some work to finish this evening."** - İş/görev bildirme
4. **"I woke up early and went for a walk."** - Günlük rutin
5. **"It's a beautiful day outside!"** - Hava durumu yorumu

---

## 🎥 Avatar Video Oluşturma

### Ses Kaydı Yöntemi
```
1. "Avatar Video Oluştur" bölümüne gidin
2. "🔴 Kaydı Başlat" butonuna tıklayın
3. Avatarın söylemesini istediğiniz metni konuşun (Türkçe veya İngilizce)
4. "⏹️ Kaydı Durdur" butonuna tıklayın
5. Ses otomatik olarak metne çevrilir
6. Metin input alanına yazılır
7. "🎥 Video Oluştur" butonuna tıklayın
8. Video işlenirken bekleyin (2-5 dakika)
9. Video hazır olduğunda "🔗 Videoyu Aç" ile açabilirsiniz
```

### Metin Girişi Yöntemi
```
1. Metin giriş alanına avatarın söylemesini istediğiniz metni yazın
2. "🎥 Video Oluştur" butonuna tıklayın
3. Video işlenirken bekleyin (2-5 dakika)
4. Video hazır olduğunda "🔗 Videoyu Aç" ile açabilirsiniz
```

### Kısıtlamalar
- Maksimum metin uzunluğu: 500 karakter
- Video işleme süresi: 2-5 dakika
- Kontrol aralığı: 5 saniye
- Maksimum bekleme süresi: ~8 dakika
- Desteklenen diller: 99 dil (Türkçe ve İngilizce optimize edilmiş)

## 📁 Proje Yapısı

```
AvatarApp/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # Ana sayfa
│   │   └── AvatarScreen.js        # Maria öğrenme + Avatar oluşturma ekranı
│   ├── services/
│   │   ├── heygenService.js       # HeyGen API servisi
│   │   └── elevenlabsService.js   # ElevenLabs API servisi (99 dil desteği)
│   ├── components/
│   │   └── AudioRecorder.js       # Ses kaydı bileşeni
│   ├── utils/
│   │   └── textComparison.js      # Metin karşılaştırma algoritmaları
│   └── App.js                     # Ana uygulama dosyası
├── assets/
│   └── video/
│       ├── 1.mp4                  # Maria video - Cümle 1
│       ├── 2.mp4                  # Maria video - Cümle 2
│       ├── 3.mp4                  # Maria video - Cümle 3
│       ├── 4.mp4                  # Maria video - Cümle 4
│       └── 5.mp4                  # Maria video - Cümle 5
├── .env                           # Ortam değişkenleri
├── babel.config.js                # Babel konfigürasyonu
├── package.json                   # Proje bağımlılıkları
└── README.md                      # Bu dosya
```

## 🔌 API Entegrasyonları

### HeyGen API

**Endpoint**: `https://api.heygen.com/v2/video/generate`

**Özellikler**:
- Avatar: Daisy (inskirt-20220818)
- Arka Plan: Yeşil (#008000)
- Video Boyutu: 1280x720
- Ses: Türkçe (2d5b0e6cf36f460aa7fc47e3eee4ba54)

**Fonksiyonlar**:
- `createVideo(text)` - Video oluşturma isteği
- `checkVideoStatus(videoId)` - Video durumunu kontrol etme
- `waitForVideoCompletion(videoId)` - Video hazır olana kadar bekleme

### ElevenLabs API

**Endpoint**: `https://api.elevenlabs.io/v1/speech-to-text`

**Özellikler**:
- Model: scribe_v1
- **Dil Desteği**: 99 dil (Otomatik algılama)
  - Türkçe: Mükemmel doğruluk
  - İngilizce: Mükemmel doğruluk
  - Diğer 97 dil: Destekleniyor
- Diarization: Etkin
- Tag Audio Events: Etkin
- Language Code: Otomatik (language_code parametresi kaldırıldı)

**Fonksiyonlar**:
- `speechToText(audioUri)` - Ses dosyasını metne çevirme (Otomatik dil algılama)
- `textToSpeech(text, voiceId)` - Metni sese çevirme (isteğe bağlı)

**Güncelleme Notları**:
- ✅ `language_code` parametresi kaldırıldı
- ✅ Otomatik dil algılama aktif edildi
- ✅ Hem Türkçe hem İngilizce mükemmel çalışıyor

## 🔐 Ortam Değişkenleri

`.env` dosyasında aşağıdaki değişkenleri tanımlayın:

```env
# HeyGen API Anahtarı
HEYGEN_API_KEY=your_heygen_api_key_here

# ElevenLabs API Anahtarı
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

### API Anahtarı Nasıl Alınır?

**HeyGen**:
1. https://www.heygen.com/ adresine gidin
2. Hesap oluşturun
3. API anahtarını Dashboard'dan alın

**ElevenLabs**:
1. https://elevenlabs.io/ adresine gidin
2. Hesap oluşturun
3. API anahtarını Settings'den alın

## 📊 Özellik Detayları

### textComparison.js Utility

**Fonksiyonlar**:

1. **`calculateSimilarity(originalText, spokenText)`**
   - İki metin arasındaki benzerlik oranını hesaplar
   - Levenshtein Distance algoritması kullanır
   - Döndürür: 0-100 arası benzerlik yüzdesi

2. **`compareWords(originalText, spokenText)`**
   - Kelime bazında detaylı karşılaştırma
   - Döndürür:
     - `correct`: Doğru kelimeler
     - `incorrect`: Yanlış kelimeler
     - `missing`: Eksik kelimeler
     - `extra`: Fazla kelimeler
     - `accuracy`: Doğruluk yüzdesi

3. **`getFeedbackMessage(similarity)`**
   - Benzerlik oranına göre geri bildirim mesajı
   - Döndürür: `{ emoji, title, message, color }`

**Algoritma Detayları**:
```javascript
// Levenshtein Distance
const distance = levenshteinDistance(text1, text2);
const similarity = ((maxLength - distance) / maxLength) * 100;

// Text Normalization
- Küçük harfe çevirme
- Noktalama işaretlerini kaldırma
- Birden fazla boşluğu tek boşluğa çevirme
```

### AudioRecorder Bileşeni

**Props**:
- `onRecordingComplete` (function) - Ses kaydı tamamlandığında çağrılan callback
- `isProcessing` (boolean) - İşlem devam ediyor mu?

**Özellikler**:
- Ses kaydı izni isteme
- Zamanlayıcı gösterimi
- Başlat/Durdur kontrolleri
- Hata yönetimi

### AvatarScreen Bileşeni

**Maria State Değişkenleri**:
- `currentIndex` - Mevcut cümle indeksi (0-4)
- `isPlaying` - Video oynatılıyor mu?
- `isPracticeMode` - Pratik modu aktif mi?
- `isRecordingPractice` - Pratik için ses kaydı yapılıyor mu?
- `practiceResult` - Pratik sonuçları (benzerlik, karşılaştırma, geri bildirim)
- `spokenText` - Kullanıcının söylediği metin

**Avatar Creation State Değişkenleri**:
- `text` - Giriş metni
- `loading` - Video oluşturma durumu
- `videoUrl` - Oluşturulan video URL'si
- `thumbnailUrl` - Video thumbnail'i
- `status` - İşlem durumu mesajı
- `error` - Hata mesajı
- `isProcessingAudio` - Ses işleme durumu
- `useVoiceInput` - Ses girişi kullanılıyor mu?

**Maria Fonksiyonları**:
- `handlePrevious()` - Önceki cümleye git
- `handleNext()` - Sonraki cümleye git
- `handlePlayVideo()` - Maria videosunu oynat/duraklat
- `handleStartPractice()` - Pratik modunu başlat
- `handleExitPractice()` - Pratik modundan çık
- `handlePracticeRecordingComplete()` - Pratik ses kaydı tamamlandı
- `handleTryAgain()` - Pratik tekrar dene

**Avatar Creation Fonksiyonları**:
- `handleRecordingComplete()` - Ses kaydı tamamlandığında (sadece metne çevirir)
- `handleCreateVideo()` - Video oluşturma (manuel)
- `handleOpenVideo()` - Videoyu açma
- `handleReset()` - Sıfırlama

## 🐛 Sorun Giderme

### "Network Error" Hatası
- API anahtarlarının doğru olduğunu kontrol edin
- İnternet bağlantısını kontrol edin
- API hizmetinin çalışıp çalışmadığını kontrol edin

### "Ses kaydı izni gerekli" Hatası
- Uygulamaya ses kaydı izni verin
- Emülatör ayarlarını kontrol edin

### Video oluşturulmadı
- Metin uzunluğunu kontrol edin (max 500 karakter)
- API anahtarının geçerli olduğunu kontrol edin
- HeyGen hizmetinin çalışıp çalışmadığını kontrol edin
- "Avatar Oluştur" butonuna tıkladığınızdan emin olun (artık otomatik oluşturmuyor)

### İngilizce ses tanınmıyor
- ✅ Bu sorun çözüldü! Artık hem Türkçe hem İngilizce destekleniyor
- ElevenLabs API otomatik dil algılama kullanıyor
- 99 dil destekleniyor

### Pratik modu sonuç göstermiyor
- Mikrofon izninin verildiğinden emin olun
- İnternet bağlantısını kontrol edin
- ElevenLabs API anahtarının geçerli olduğunu kontrol edin

### Maria videoları oynatılmıyor
- `assets/video/` klasöründe 1.mp4, 2.mp4, 3.mp4, 4.mp4, 5.mp4 dosyalarının olduğundan emin olun
- Video dosyalarının bozuk olmadığını kontrol edin

## 📝 Lisans

Bu proje MIT Lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

Augment Agent tarafından geliştirilmiştir.

## 🤝 Katkıda Bulunma

Katkılarınız hoş geldiniz! Lütfen bir pull request gönderin.

## 📞 İletişim

Sorularınız veya önerileriniz için bir issue açın.

---

## 🎓 Eğitim İçeriği

### İngilizce Cümleler ve Kullanım Alanları

1. **"I am a student at Samsun University."**
   - Kategori: Kendini tanıtma
   - Kullanım: İlk tanışma, sosyal ortamlar
   - Pratik: Üniversite adını değiştirerek pratik yapın

2. **"Let's grab a coffee after class."**
   - Kategori: Sosyal davet
   - Kullanım: Arkadaşlarla buluşma planı
   - Pratik: "coffee" yerine "lunch", "dinner" deneyin

3. **"I have some work to finish this evening."**
   - Kategori: İş/görev bildirme
   - Kullanım: Planları açıklama, mazeret bildirme
   - Pratik: "this evening" yerine "today", "tomorrow" deneyin

4. **"I woke up early and went for a walk."**
   - Kategori: Günlük rutin
   - Kullanım: Geçmiş zaman anlatımı
   - Pratik: "walk" yerine "run", "jog" deneyin

5. **"It's a beautiful day outside!"**
   - Kategori: Hava durumu yorumu
   - Kullanım: Sohbet başlatma, gözlem paylaşma
   - Pratik: "beautiful" yerine "sunny", "rainy" deneyin

---

## 📈 Gelecek Özellikler

- [ ] Daha fazla İngilizce cümle ekleme
- [ ] Farklı zorluk seviyeleri (Başlangıç, Orta, İleri)
- [ ] İlerleme takibi ve istatistikler
- [ ] Başarı rozetleri ve ödüller
- [ ] Günlük pratik hedefleri
- [ ] Sesli geri bildirim (telaffuz önerileri)
- [ ] Farklı diller için destek (İspanyolca, Fransızca, vb.)
- [ ] Offline mod (internet olmadan pratik)

---

**Son Güncelleme**: 2025-11-01
**Versiyon**: 2.0.0
**Yeni Özellikler**: Maria ile İngilizce Öğrenme, Pratik Modu, Çoklu Dil Desteği

