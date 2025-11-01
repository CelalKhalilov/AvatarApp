# 🔧 Sorun Giderme Rehberi

Avatar App'i kullanırken karşılaşabileceğiniz sorunlar ve çözümleri burada bulabilirsiniz.

## 🚀 Kurulum Sorunları

### Problem: "npm install" başarısız oluyor

**Çözüm**:
```bash
# npm cache'i temizleyin
npm cache clean --force

# node_modules ve package-lock.json silin
rm -rf node_modules package-lock.json

# Yeniden yükleyin
npm install
```

### Problem: "Expo CLI bulunamadı"

**Çözüm**:
```bash
# Expo CLI'yi global olarak yükleyin
npm install -g expo-cli

# Sürümü kontrol edin
expo --version
```

### Problem: "Port 19000 zaten kullanımda"

**Çözüm**:
```bash
# Eski process'i öldürün
# Windows:
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# macOS/Linux:
lsof -ti:19000 | xargs kill -9

# Farklı port kullanın
expo start --port 19001
```

## 🔑 API Anahtarı Sorunları

### Problem: "Cannot find module 'babel-plugin-react-native-dotenv'"

**Çözüm**:
```bash
# Babel plugin'i yükleyin
npm install --save-dev babel-plugin-react-native-dotenv

# babel.config.js'de doğru plugin adını kullanın
plugins: ['module:react-native-dotenv']
```

### Problem: "API anahtarı tanınmıyor"

**Çözüm**:
1. `.env` dosyasının proje kökünde olduğunu kontrol edin
2. Dosya adının tam olarak `.env` olduğunu kontrol edin
3. API anahtarlarının doğru olduğunu kontrol edin
4. Uygulamayı yeniden başlatın: `npm start`

### Problem: "ELEVENLABS_API_KEY undefined"

**Çözüm**:
```javascript
// .env dosyasında tanımlı mı kontrol edin
ELEVENLABS_API_KEY=your_actual_key_here

// Uygulamayı yeniden başlatın
npm start

// Gerekirse cache'i temizleyin
npm start -- --clear
```

## 🎙️ Ses Kaydı Sorunları

### Problem: "Ses kaydı izni gerekli" hatası

**Çözüm**:
1. Emülatör ayarlarını açın
2. Uygulamaya ses kaydı izni verin
3. Uygulamayı yeniden başlatın

**Android Emulator**:
- Settings → Apps → Avatar App → Permissions
- Microphone → Allow

**iOS Simulator**:
- Settings → Privacy → Microphone
- Avatar App → Allow

### Problem: "Ses kaydı başlatılamıyor"

**Çözüm**:
```javascript
// expo-av'nin doğru sürümü yüklü mü kontrol edin
npm list expo-av

// Gerekirse yeniden yükleyin
npx expo install expo-av@~13.2.1
```

### Problem: "Ses dosyası işlenemedi"

**Çözüm**:
1. Ses dosyasının WAV formatında olduğunu kontrol edin
2. Ses dosyasının boş olmadığını kontrol edin
3. Ses kalitesini kontrol edin (HIGH_QUALITY kullanılıyor)

## 🌐 Network Sorunları

### Problem: "Network Error" - ElevenLabs API

**Çözüm**:
1. İnternet bağlantısını kontrol edin
2. API anahtarının geçerli olduğunu kontrol edin
3. ElevenLabs hizmetinin çalışıp çalışmadığını kontrol edin
4. Firewall ayarlarını kontrol edin

```bash
# API'ye bağlantıyı test edin
curl -H "xi-api-key: YOUR_KEY" https://api.elevenlabs.io/v1/speech-to-text
```

### Problem: "Network Error" - HeyGen API

**Çözüm**:
1. İnternet bağlantısını kontrol edin
2. API anahtarının geçerli olduğunu kontrol edin
3. HeyGen hizmetinin çalışıp çalışmadığını kontrol edin

```bash
# API'ye bağlantıyı test edin
curl -H "X-Api-Key: YOUR_KEY" https://api.heygen.com/v1/video_status.get
```

### Problem: "Timeout" hatası

**Çözüm**:
1. İnternet hızını kontrol edin
2. Polling aralığını artırın (heygenService.js'de)
3. Maksimum bekleme süresini artırın

```javascript
// heygenService.js'de
const POLLING_INTERVAL = 5000; // 5 saniye
const MAX_ATTEMPTS = 96; // ~8 dakika
```

## 🎥 Video Oluşturma Sorunları

### Problem: "Video oluşturulamadı"

**Çözüm**:
1. Metin uzunluğunu kontrol edin (max 500 karakter)
2. API anahtarının geçerli olduğunu kontrol edin
3. HeyGen hizmetinin çalışıp çalışmadığını kontrol edin
4. Metin içeriğini kontrol edin (uygun karakterler)

### Problem: "Video URL'si boş"

**Çözüm**:
1. Video işleme süresini bekleyin (2-5 dakika)
2. Polling aralığını kontrol edin
3. Video ID'sinin doğru olduğunu kontrol edin

### Problem: "Thumbnail gösterilmiyor"

**Çözüm**:
1. Video URL'sinin geçerli olduğunu kontrol edin
2. İnternet bağlantısını kontrol edin
3. Image component'inin doğru yapılandırıldığını kontrol edin

## 📱 Emulator Sorunları

### Problem: "Emulator başlamıyor"

**Çözüm**:
```bash
# Android SDK'nın yüklü olduğunu kontrol edin
flutter doctor

# Emulator'ü manuel olarak başlatın
emulator -avd Pixel_7_API_30

# Expo'ya bağlanın
expo start
```

### Problem: "Emulator'de uygulama yüklenmedi"

**Çözüm**:
```bash
# Uygulamayı temizleyin
npm start -- --clear

# Emulator'ü yeniden başlatın
adb kill-server
adb start-server

# Yeniden deneyin
npm start
```

### Problem: "Emulator'de ses kaydı çalışmıyor"

**Çözüm**:
1. Emulator ayarlarında mikrofon etkinleştirilmiş mi kontrol edin
2. Emulator'ü yeniden başlatın
3. Farklı emulator sürümünü deneyin

## 🐛 Hata Mesajları

### "Cannot find module '@env'"

**Çözüm**:
```javascript
// Doğru import kullanın
import { HEYGEN_API_KEY } from '@env';

// babel.config.js'de plugin'i kontrol edin
plugins: ['module:react-native-dotenv']
```

### "Unexpected token" hatası

**Çözüm**:
1. Babel cache'i temizleyin
2. node_modules'ü silin ve yeniden yükleyin
3. Metro bundler'ı temizleyin

```bash
npm start -- --clear
```

### "Module not found" hatası

**Çözüm**:
```bash
# Tüm bağımlılıkları yükleyin
npm install

# Eksik paketleri yükleyin
npm install expo-av expo-file-system expo-permissions
```

## 📊 Performans Sorunları

### Problem: "Uygulama yavaş çalışıyor"

**Çözüm**:
1. Gereksiz re-render'ları azaltın
2. State güncellemelerini optimize edin
3. Büyük listeleri lazy load edin
4. Emulator'ün RAM'ini artırın

### Problem: "Video işleme çok uzun sürüyor"

**Çözüm**:
1. HeyGen hizmetinin durumunu kontrol edin
2. İnternet hızını kontrol edin
3. Metin uzunluğunu azaltın
4. Polling aralığını artırın

## 🔍 Debug Etme

### Console Logs Etkinleştirme

```javascript
// Hata ayıklama için console.log ekleyin
console.log('Debug:', variable);

// React Native debugger'ı açın
// Emulator'de: Ctrl+M (Android) veya Cmd+D (iOS)
// "Debug JS Remotely" seçin
```

### Network Requests Kontrol Etme

```javascript
// Fetch interceptor ekleyin
const originalFetch = fetch;
global.fetch = function(...args) {
  console.log('Fetch:', args[0]);
  return originalFetch.apply(this, args);
};
```

### State Debugging

```javascript
// State değişikliklerini izleyin
useEffect(() => {
  console.log('State updated:', { text, loading, error });
}, [text, loading, error]);
```

## 📞 Daha Fazla Yardım

- GitHub Issues: Sorun bildirin
- Dokümantasyon: README.md ve API_DOCUMENTATION.md
- API Dokümantasyonu: HeyGen ve ElevenLabs resmi dokümantasyonu

---

**Son Güncelleme**: 2025-10-27

