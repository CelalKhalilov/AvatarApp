import axios from 'axios';
import { HEYGEN_API_KEY } from '@env';

const API_KEY = HEYGEN_API_KEY || 'sk_V2_hgu_klLwrXfJZib_f5IBXbBmhH4cT5TiBqWo2vQ1MOHBX6yo';
const BASE_URL = 'https://api.heygen.com';

// Video oluşturma isteği
export const createVideo = async (text) => {
  try {
    const url = `${BASE_URL}/v2/video/generate`;
    
    const headers = {
      'X-Api-Key': API_KEY,
      'Content-Type': 'application/json',
    };
    
    const payload = {
      video_inputs: [
        {
          character: {
            type: 'avatar',
            avatar_id: 'Daisy-inskirt-20220818',
            avatar_style: 'normal',
          },
          voice: {
            type: 'text',
            input_text: text,
            voice_id: '2d5b0e6cf36f460aa7fc47e3eee4ba54',
          },
          background: {
            type: 'color',
            value: '#008000',
          },
        },
      ],
      dimension: {
        width: 1280,
        height: 720,
      },
    };
    
    const response = await axios.post(url, payload, { headers });
    
    if (response.status === 200) {
      const videoId = response.data?.data?.video_id;
      return {
        success: true,
        videoId,
        message: 'Video oluşturma isteği başarılı!',
      };
    }
  } catch (error) {
    console.error('Video oluşturma hatası:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
};

// Video durumunu kontrol etme
export const checkVideoStatus = async (videoId) => {
  try {
    const url = `${BASE_URL}/v1/video_status.get?video_id=${videoId}`;
    
    const headers = {
      'X-Api-Key': API_KEY,
    };
    
    const response = await axios.get(url, { headers });
    
    if (response.status === 200) {
      const data = response.data?.data || {};
      return {
        success: true,
        status: data.status,
        videoUrl: data.video_url,
        thumbnailUrl: data.thumbnail_url,
        error: data.error,
      };
    }
  } catch (error) {
    console.error('Durum kontrol hatası:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
};

// Video hazır olana kadar bekle
export const waitForVideoCompletion = async (videoId, maxAttempts = 100, delayMs = 5000) => {
  let attempt = 0;
  
  while (attempt < maxAttempts) {
    const statusResult = await checkVideoStatus(videoId);
    
    if (!statusResult.success) {
      return {
        success: false,
        error: statusResult.error,
      };
    }
    
    const status = statusResult.status;
    
    if (status === 'completed') {
      return {
        success: true,
        status: 'completed',
        videoUrl: statusResult.videoUrl,
        thumbnailUrl: statusResult.thumbnailUrl,
      };
    } else if (status === 'failed') {
      return {
        success: false,
        status: 'failed',
        error: statusResult.error || 'Video oluşturma başarısız oldu',
      };
    }
    
    // Bir sonraki denemeye kadar bekle
    await new Promise(resolve => setTimeout(resolve, delayMs));
    attempt++;
  }
  
  return {
    success: false,
    status: 'timeout',
    error: 'Video işleme zaman aşımına uğradı',
    videoId,
  };
};

