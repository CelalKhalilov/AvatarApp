import { ELEVENLABS_API_KEY } from '@env';

const API_KEY = ELEVENLABS_API_KEY || 'your_elevenlabs_api_key_here';
const BASE_URL = 'https://api.elevenlabs.io/v1';

// Ses dosyasını metne çevir (Speech-to-Text)
export const speechToText = async (audioUri) => {
  try {
    const url = `${BASE_URL}/speech-to-text`;

    // Ses dosyasını blob olarak oku
    const response = await fetch(audioUri);
    const blob = await response.blob();

    // FormData oluştur
    const formData = new FormData();
    formData.append('file', {
      uri: audioUri,
      type: 'audio/wav',
      name: 'audio.wav',
    });
    formData.append('model_id', 'scribe_v1');
    // language_code parametresini kaldırarak otomatik dil algılama aktif edildi
    // Bu sayede hem Türkçe hem İngilizce (ve 99 dil) destekleniyor
    formData.append('tag_audio_events', 'true');
    formData.append('diarize', 'true');

    const transcriptionResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
      },
      body: formData,
    });

    if (!transcriptionResponse.ok) {
      const errorData = await transcriptionResponse.json();
      return {
        success: false,
        error: errorData.message || `HTTP ${transcriptionResponse.status}`,
      };
    }

    const data = await transcriptionResponse.json();
    const text = data?.text || '';

    return {
      success: true,
      text,
      message: 'Ses başarıyla metne çevrildi!',
    };
  } catch (error) {
    console.error('Speech-to-Text hatası:', error);
    return {
      success: false,
      error: error.message || 'Bilinmeyen hata',
    };
  }
};

// Metin-to-Speech (isteğe bağlı)
export const textToSpeech = async (text, voiceId = 'EXAVITQu4vr4xnSDxMaL') => {
  try {
    const url = `${BASE_URL}/text-to-speech/${voiceId}`;

    const payload = {
      text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
      },
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.message || `HTTP ${response.status}`,
      };
    }

    const audioData = await response.json();

    return {
      success: true,
      audioData,
      message: 'Metin sese çevrildi!',
    };
  } catch (error) {
    console.error('Text-to-Speech hatası:', error);
    return {
      success: false,
      error: error.message || 'Bilinmeyen hata',
    };
  }
};

