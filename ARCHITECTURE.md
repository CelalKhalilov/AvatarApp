# 🏗️ Proje Mimarisi

Bu dokümanda Avatar App'in teknik mimarisi ve tasarım kararları açıklanmaktadır.

## 📐 Genel Mimari

```
┌─────────────────────────────────────────────────────────┐
│                    React Native App                      │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Navigation Layer                     │   │
│  │  (React Navigation - Native Stack Navigator)     │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Screen Components                    │   │
│  │  ├─ HomeScreen                                   │   │
│  │  └─ AvatarScreen                                 │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │           UI Components Layer                     │   │
│  │  ├─ AudioRecorder                                │   │
│  │  ├─ TextInput                                    │   │
│  │  ├─ Buttons                                      │   │
│  │  └─ Status Indicators                            │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │            Services Layer                         │   │
│  │  ├─ heygenService                                │   │
│  │  └─ elevenlabsService                            │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                               │
│  ┌──────────────────────────────────────────────────┐   │
│  │         External APIs & Libraries                │   │
│  │  ├─ HeyGen API                                   │   │
│  │  ├─ ElevenLabs API                               │   │
│  │  ├─ Expo Audio (expo-av)                         │   │
│  │  └─ Expo File System                             │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Veri Akışı

### Ses Kaydı → Video Oluşturma Akışı

```
┌─────────────────┐
│  Kullanıcı      │
│  Konuşuyor      │
└────────┬────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  AudioRecorder Bileşeni             │
│  - Ses kaydı başlat                 │
│  - Ses dosyası oluştur              │
│  - onRecordingComplete callback      │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  handleRecordingComplete()           │
│  - Ses dosyası URI'sini al           │
│  - speechToText() çağır              │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  ElevenLabs API                      │
│  - Ses → Metin dönüşümü              │
│  - Türkçe dil desteği                │
│  - Diarization etkin                 │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Metin Alındı                        │
│  - setText() state güncelle          │
│  - handleCreateVideo() çağır         │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  HeyGen API                          │
│  - Metin → Video oluşturma           │
│  - Video ID döndür                   │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Video Durumu Kontrol                │
│  - 5 saniye aralıkla kontrol         │
│  - Maksimum 8 dakika bekleme         │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  Video Hazır                         │
│  - URL ve thumbnail göster           │
│  - Videoyu aç seçeneği               │
└─────────────────────────────────────┘
```

## 📦 Bileşen Yapısı

### HomeScreen
```javascript
HomeScreen
├── State: Yok
├── Props: { navigation }
└── Render:
    ├── ScrollView
    ├── Title
    ├── Description
    └── Navigation Button → AvatarScreen
```

### AvatarScreen
```javascript
AvatarScreen
├── State:
│   ├── text (string)
│   ├── loading (boolean)
│   ├── videoUrl (string)
│   ├── thumbnailUrl (string)
│   ├── status (string)
│   ├── error (string)
│   ├── isProcessingAudio (boolean)
│   └── useVoiceInput (boolean)
├── Props: { navigation }
├── Handlers:
│   ├── handleRecordingComplete()
│   ├── handleCreateVideo()
│   ├── handleOpenVideo()
│   └── handleReset()
└── Render:
    ├── AudioRecorder
    ├── TextInput
    ├── Buttons
    ├── Status Messages
    └── Video Display
```

### AudioRecorder
```javascript
AudioRecorder
├── State:
│   ├── isRecording (boolean)
│   └── recordingTime (number)
├── Props:
│   ├── onRecordingComplete (function)
│   └── isProcessing (boolean)
├── Handlers:
│   ├── startRecording()
│   └── stopRecording()
└── Render:
    ├── Record Button
    ├── Stop Button
    └── Timer Display
```

## 🔌 Servis Katmanı

### heygenService.js

**Fonksiyonlar**:

1. **createVideo(text)**
   - Giriş: Metin (string)
   - Çıkış: { success, videoId, error }
   - İşlem: Video oluşturma isteği gönder

2. **checkVideoStatus(videoId)**
   - Giriş: Video ID (string)
   - Çıkış: { success, status, videoUrl, thumbnailUrl, error }
   - İşlem: Video durumunu kontrol et

3. **waitForVideoCompletion(videoId)**
   - Giriş: Video ID (string)
   - Çıkış: { success, videoUrl, thumbnailUrl, error }
   - İşlem: Video hazır olana kadar bekle

### elevenlabsService.js

**Fonksiyonlar**:

1. **speechToText(audioUri)**
   - Giriş: Ses dosyası URI (string)
   - Çıkış: { success, text, error }
   - İşlem: Ses dosyasını metne çevir

2. **textToSpeech(text, voiceId)**
   - Giriş: Metin (string), Ses ID (string)
   - Çıkış: { success, audioData, error }
   - İşlem: Metni sese çevir (isteğe bağlı)

## 🔐 Hata Yönetimi

### Hata Türleri

1. **Network Hataları**
   - API bağlantı hatası
   - Timeout hatası
   - İnternet bağlantısı yok

2. **Validasyon Hataları**
   - Boş metin
   - Metin uzunluğu aşıldı
   - Geçersiz API anahtarı

3. **İzin Hataları**
   - Ses kaydı izni yok
   - Dosya sistemi izni yok

4. **API Hataları**
   - HeyGen API hatası
   - ElevenLabs API hatası
   - Video oluşturma başarısız

### Hata Yönetimi Stratejisi

```javascript
try {
  // İşlem
} catch (error) {
  // Hata türünü belirle
  if (error.response?.status === 401) {
    // API anahtarı hatası
  } else if (error.code === 'ECONNREFUSED') {
    // Bağlantı hatası
  } else {
    // Genel hata
  }
  
  // Kullanıcıya bildir
  setError(error.message);
}
```

## 🎨 State Yönetimi

### AvatarScreen State Akışı

```
Initial State
    ↓
User Input (Text or Voice)
    ↓
Processing State (loading = true)
    ↓
API Call (HeyGen)
    ↓
Polling State (checkVideoStatus)
    ↓
Success State (videoUrl set)
    ↓
Display Result
    ↓
Reset Option
```

## 📊 API Entegrasyonları

### HeyGen API

**Base URL**: `https://api.heygen.com`

**Endpoints**:
- `POST /v2/video/generate` - Video oluştur
- `GET /v1/video_status.get` - Video durumunu kontrol et

**Authentication**: Header'da `X-Api-Key`

### ElevenLabs API

**Base URL**: `https://api.elevenlabs.io`

**Endpoints**:
- `POST /v1/speech-to-text` - Ses tanıma
- `POST /v1/text-to-speech/{voice_id}` - Metin-to-speech

**Authentication**: Header'da `xi-api-key`

## 🔄 Polling Mekanizması

Video oluşturma işlemi asenkron olduğu için polling kullanılır:

```javascript
const waitForVideoCompletion = async (videoId) => {
  let attempt = 0;
  const maxAttempts = 96; // ~8 dakika (5 saniye aralıkla)
  
  while (attempt < maxAttempts) {
    const status = await checkVideoStatus(videoId);
    
    if (status.success && status.videoUrl) {
      return { success: true, videoUrl: status.videoUrl };
    }
    
    await new Promise(resolve => setTimeout(resolve, 5000)); // 5 saniye bekle
    attempt++;
  }
  
  return { success: false, error: 'Timeout' };
};
```

## 🚀 Performans Optimizasyonları

1. **Lazy Loading**: Bileşenler gerektiğinde yüklenir
2. **State Optimization**: Gereksiz re-render'lar önlenir
3. **API Caching**: Tekrarlanan istekler azaltılır
4. **Async Operations**: Ağır işlemler asenkron yapılır

## 🔒 Güvenlik

1. **API Anahtarları**: `.env` dosyasında saklanır
2. **HTTPS**: Tüm API çağrıları HTTPS üzerinden
3. **Input Validation**: Kullanıcı girdileri doğrulanır
4. **Error Handling**: Hassas bilgiler açığa çıkmaz

## 📈 Ölçeklenebilirlik

Gelecekte eklenmesi planlanan özellikler:

1. **Kullanıcı Yönetimi**: Hesap sistemi
2. **Video Geçmişi**: Oluşturulan videoları kaydetme
3. **Çoklu Avatar**: Farklı avatar seçenekleri
4. **Çoklu Dil**: Farklı dil desteği
5. **Offline Mod**: İnternet olmadan kullanım

---

**Son Güncelleme**: 2025-10-27

