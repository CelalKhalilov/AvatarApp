// Levenshtein Distance algoritması - iki metin arasındaki farkı hesaplar
const levenshteinDistance = (str1, str2) => {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = [];

  // Boş string kontrolü
  if (len1 === 0) return len2;
  if (len2 === 0) return len1;

  // Matrix oluştur
  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  // Matrix'i doldur
  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (str1.charAt(i - 1) === str2.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[len1][len2];
};

// İki metni normalize et (küçük harf, noktalama işaretlerini kaldır)
const normalizeText = (text) => {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, '') // Noktalama işaretlerini kaldır
    .replace(/\s+/g, ' ')        // Birden fazla boşluğu tek boşluğa çevir
    .trim();
};

// İki metin arasındaki benzerlik oranını hesapla (0-100 arası)
export const calculateSimilarity = (originalText, spokenText) => {
  const normalized1 = normalizeText(originalText);
  const normalized2 = normalizeText(spokenText);

  const distance = levenshteinDistance(normalized1, normalized2);
  const maxLength = Math.max(normalized1.length, normalized2.length);

  if (maxLength === 0) return 100;

  const similarity = ((maxLength - distance) / maxLength) * 100;
  return Math.max(0, Math.min(100, similarity)); // 0-100 arası sınırla
};

// Kelime bazında karşılaştırma - hangi kelimelerin doğru/yanlış olduğunu göster
export const compareWords = (originalText, spokenText) => {
  const originalWords = normalizeText(originalText).split(' ');
  const spokenWords = normalizeText(spokenText).split(' ');

  const result = {
    correct: [],
    incorrect: [],
    missing: [],
    extra: [],
    totalWords: originalWords.length,
    correctCount: 0,
  };

  // Her kelimeyi karşılaştır
  const maxLength = Math.max(originalWords.length, spokenWords.length);
  
  for (let i = 0; i < maxLength; i++) {
    const originalWord = originalWords[i];
    const spokenWord = spokenWords[i];

    if (originalWord && spokenWord) {
      if (originalWord === spokenWord) {
        result.correct.push({ word: originalWord, position: i });
        result.correctCount++;
      } else {
        result.incorrect.push({
          expected: originalWord,
          spoken: spokenWord,
          position: i,
        });
      }
    } else if (originalWord && !spokenWord) {
      result.missing.push({ word: originalWord, position: i });
    } else if (!originalWord && spokenWord) {
      result.extra.push({ word: spokenWord, position: i });
    }
  }

  result.accuracy = (result.correctCount / result.totalWords) * 100;

  return result;
};

// Geri bildirim mesajı oluştur
export const getFeedbackMessage = (similarity) => {
  if (similarity >= 95) {
    return {
      emoji: '🎉',
      title: 'Mükemmel!',
      message: 'Telaffuzunuz harika! Cümleyi neredeyse kusursuz söylediniz.',
      color: '#10B981', // Green
    };
  } else if (similarity >= 85) {
    return {
      emoji: '✨',
      title: 'Çok İyi!',
      message: 'Harika gidiyorsunuz! Küçük hatalar var ama çok başarılısınız.',
      color: '#3B82F6', // Blue
    };
  } else if (similarity >= 70) {
    return {
      emoji: '👍',
      title: 'İyi!',
      message: 'İyi bir başlangıç! Biraz daha pratik yaparak gelişebilirsiniz.',
      color: '#F59E0B', // Orange
    };
  } else if (similarity >= 50) {
    return {
      emoji: '💪',
      title: 'Devam Edin!',
      message: 'Pratik yapmaya devam edin. Her deneme sizi daha iyiye götürür.',
      color: '#EF4444', // Red
    };
  } else {
    return {
      emoji: '🔄',
      title: 'Tekrar Deneyin',
      message: 'Cümleyi tekrar dinleyin ve yavaşça söylemeyi deneyin.',
      color: '#6B7280', // Gray
    };
  }
};

