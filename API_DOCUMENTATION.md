# 📚 API Dokümantasyonu

Bu dokümanda Avatar App'in kullandığı API'ler ve servis fonksiyonları açıklanmaktadır.

## 🎬 HeyGen API

### Genel Bilgiler

- **Base URL**: `https://api.heygen.com`
- **Authentication**: `X-Api-Key` header'ında API anahtarı
- **Response Format**: JSON

### Endpoints

#### 1. Video Oluşturma

**Endpoint**: `POST /v2/video/generate`

**Request**:
```javascript
{
  text: "Merhaba, ben bir yapay zeka avatarıyım",
  avatar_id: "Daisy-inskirt-20220818",
  voice: {
    voice_id: "2d5b0e6cf36f460aa7fc47e3eee4ba54"
  },
  background: {
    color: "#008000"
  },
  dimension: {
    width: 1280,
    height: 720
  }
}
```

**Response**:
```javascript
{
  data: {
    video_id: "abc123def456",
    status: "pending"
  }
}
```

**Hata Yanıtları**:
- `400`: Geçersiz istek
- `401`: Geçersiz API anahtarı
- `429`: Rate limit aşıldı
- `500`: Sunucu hatası

#### 2. Video Durumunu Kontrol Etme

**Endpoint**: `GET /v1/video_status.get?video_id={videoId}`

**Response**:
```javascript
{
  data: {
    video_id: "abc123def456",
    status: "completed",
    video_url: "https://...",
    thumbnail_url: "https://..."
  }
}
```

**Status Değerleri**:
- `pending` - İşlem başladı
- `processing` - İşlem devam ediyor
- `completed` - İşlem tamamlandı
- `failed` - İşlem başarısız

### Servis Fonksiyonları

#### createVideo(text)

Video oluşturma isteği gönderir.

```javascript
import { createVideo } from './services/heygenService';

const result = await createVideo("Merhaba dünya!");

// Başarılı yanıt
{
  success: true,
  videoId: "abc123def456"
}

// Hata yanıtı
{
  success: false,
  error: "Hata mesajı"
}
```

#### checkVideoStatus(videoId)

Video durumunu kontrol eder.

```javascript
import { checkVideoStatus } from './services/heygenService';

const result = await checkVideoStatus("abc123def456");

// Başarılı yanıt
{
  success: true,
  status: "completed",
  videoUrl: "https://...",
  thumbnailUrl: "https://..."
}

// Hata yanıtı
{
  success: false,
  error: "Video bulunamadı"
}
```

#### waitForVideoCompletion(videoId)

Video hazır olana kadar bekler.

```javascript
import { waitForVideoCompletion } from './services/heygenService';

const result = await waitForVideoCompletion("abc123def456");

// Başarılı yanıt
{
  success: true,
  videoUrl: "https://...",
  thumbnailUrl: "https://..."
}

// Timeout yanıtı
{
  success: false,
  error: "Video oluşturma zaman aşımına uğradı"
}
```

## 🎙️ ElevenLabs API

### Genel Bilgiler

- **Base URL**: `https://api.elevenlabs.io`
- **Authentication**: `xi-api-key` header'ında API anahtarı
- **Response Format**: JSON

### Endpoints

#### 1. Speech-to-Text (Ses Tanıma)

**Endpoint**: `POST /v1/speech-to-text`

**Request** (multipart/form-data):
```
file: <audio file>
model_id: scribe_v1
language_code: tur
tag_audio_events: true
diarize: true
```

**Response**:
```javascript
{
  text: "Merhaba, ben bir yapay zeka avatarıyım",
  chunks: [
    {
      begin_time: 0,
      end_time: 2.5,
      text: "Merhaba"
    }
  ]
}
```

#### 2. Text-to-Speech (Metin-to-Ses)

**Endpoint**: `POST /v1/text-to-speech/{voice_id}`

**Request**:
```javascript
{
  text: "Merhaba dünya",
  model_id: "eleven_monolingual_v1",
  voice_settings: {
    stability: 0.5,
    similarity_boost: 0.75
  }
}
```

**Response**: Audio dosyası (binary)

### Servis Fonksiyonları

#### speechToText(audioUri)

Ses dosyasını metne çevirir.

```javascript
import { speechToText } from './services/elevenlabsService';

const result = await speechToText("file:///path/to/audio.wav");

// Başarılı yanıt
{
  success: true,
  text: "Merhaba, ben bir yapay zeka avatarıyım",
  message: "Ses başarıyla metne çevrildi!"
}

// Hata yanıtı
{
  success: false,
  error: "Ses dosyası işlenemedi"
}
```

#### textToSpeech(text, voiceId)

Metni sese çevirir.

```javascript
import { textToSpeech } from './services/elevenlabsService';

const result = await textToSpeech(
  "Merhaba dünya",
  "EXAVITQu4vr4xnSDxMaL"
);

// Başarılı yanıt
{
  success: true,
  audioData: <binary>,
  message: "Metin sese çevrildi!"
}

// Hata yanıtı
{
  success: false,
  error: "Metin sese çevrilemedi"
}
```

## 🔄 İş Akışı Örneği

### Tam Akış: Ses → Metin → Video

```javascript
import { speechToText } from './services/elevenlabsService';
import { createVideo, waitForVideoCompletion } from './services/heygenService';

async function createVideoFromAudio(audioUri) {
  try {
    // 1. Ses dosyasını metne çevir
    const textResult = await speechToText(audioUri);
    if (!textResult.success) {
      throw new Error(textResult.error);
    }
    
    const text = textResult.text;
    console.log("Metin:", text);
    
    // 2. Video oluştur
    const videoResult = await createVideo(text);
    if (!videoResult.success) {
      throw new Error(videoResult.error);
    }
    
    const videoId = videoResult.videoId;
    console.log("Video ID:", videoId);
    
    // 3. Video hazır olana kadar bekle
    const completionResult = await waitForVideoCompletion(videoId);
    if (!completionResult.success) {
      throw new Error(completionResult.error);
    }
    
    console.log("Video URL:", completionResult.videoUrl);
    return completionResult;
    
  } catch (error) {
    console.error("Hata:", error.message);
    throw error;
  }
}
```

## 🔐 Hata Kodları

### HeyGen Hata Kodları

| Kod | Açıklama |
|-----|----------|
| 400 | Geçersiz istek parametreleri |
| 401 | Geçersiz veya eksik API anahtarı |
| 403 | Erişim reddedildi |
| 404 | Video bulunamadı |
| 429 | Çok fazla istek (Rate limit) |
| 500 | Sunucu hatası |

### ElevenLabs Hata Kodları

| Kod | Açıklama |
|-----|----------|
| 400 | Geçersiz istek parametreleri |
| 401 | Geçersiz veya eksik API anahtarı |
| 413 | Dosya çok büyük |
| 429 | Çok fazla istek (Rate limit) |
| 500 | Sunucu hatası |

## 📊 Rate Limiting

### HeyGen
- **Limit**: 100 istek/dakika
- **Header**: `X-RateLimit-Remaining`

### ElevenLabs
- **Limit**: 50 istek/dakika
- **Header**: `x-ratelimit-remaining`

## 🔑 API Anahtarı Alma

### HeyGen
1. https://www.heygen.com/ adresine gidin
2. Hesap oluşturun
3. Dashboard → API Keys
4. Yeni API anahtarı oluşturun

### ElevenLabs
1. https://elevenlabs.io/ adresine gidin
2. Hesap oluşturun
3. Settings → API Keys
4. API anahtarınızı kopyalayın

## 🧪 Test Etme

### cURL ile Test

**HeyGen Video Oluşturma**:
```bash
curl -X POST https://api.heygen.com/v2/video/generate \
  -H "X-Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Merhaba",
    "avatar_id": "Daisy-inskirt-20220818",
    "voice": {"voice_id": "2d5b0e6cf36f460aa7fc47e3eee4ba54"}
  }'
```

**ElevenLabs Speech-to-Text**:
```bash
curl -X POST https://api.elevenlabs.io/v1/speech-to-text \
  -H "xi-api-key: YOUR_API_KEY" \
  -F "file=@audio.wav" \
  -F "model_id=scribe_v1" \
  -F "language_code=tur"
```

## 📈 Performans İpuçları

1. **Caching**: Aynı metinler için video URL'lerini cache'leyin
2. **Batch Processing**: Birden fazla video oluşturmayı optimize edin
3. **Polling Aralığı**: Kontrol aralığını gerekirse artırın
4. **Error Handling**: Retry mekanizması ekleyin

---

**Son Güncelleme**: 2025-10-27

