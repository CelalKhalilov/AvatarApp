import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import { Video } from 'expo-av';
import { createVideo, waitForVideoCompletion } from '../services/heygenService';
import { speechToText } from '../services/elevenlabsService';
import AudioRecorder from '../components/AudioRecorder';
import { calculateSimilarity, compareWords, getFeedbackMessage } from '../utils/textComparison';

const { width } = Dimensions.get('window');

const sentences = [
  { id: 1, text: "I am a student at Samsun University.", video: require('../../assets/video/1.mp4') },
  { id: 2, text: "Let's grab a coffee after class.", video: require('../../assets/video/2.mp4') },
  { id: 3, text: "I have some work to finish this evening.", video: require('../../assets/video/3.mp4') },
  { id: 4, text: "I woke up early and went for a walk.", video: require('../../assets/video/4.mp4') },
  { id: 5, text: "It's a beautiful day outside!", video: require('../../assets/video/5.mp4') },
];

export default function AvatarScreen({ navigation }) {
  // Maria video states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  // Maria practice states
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [isRecordingPractice, setIsRecordingPractice] = useState(false);
  const [practiceResult, setPracticeResult] = useState(null);
  const [spokenText, setSpokenText] = useState('');

  // Avatar creation states
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [isProcessingAudio, setIsProcessingAudio] = useState(false);
  const [useVoiceInput, setUseVoiceInput] = useState(false);

  const currentSentence = sentences[currentIndex];

  const handleRecordingComplete = async (audioUri) => {
    setIsProcessingAudio(true);
    setError('');
    setStatus('Ses metne çevriliyor...');

    try {
      const result = await speechToText(audioUri);

      if (result.success) {
        setText(result.text);
        setStatus('✅ Ses başarıyla metne çevrildi! Şimdi "Avatar Oluştur" butonuna tıklayın.');
        setUseVoiceInput(false);
      } else {
        setError(result.error || 'Ses metne çevrilemedi');
        setStatus('');
      }
    } catch (err) {
      setError(err.message || 'Bir hata oluştu');
      setStatus('');
    } finally {
      setIsProcessingAudio(false);
    }
  };

  const handleCreateVideo = async (videoText = null) => {
    const textToUse = videoText || text;

    // Metin kontrolü
    if (!textToUse || typeof textToUse !== 'string' || !textToUse.trim()) {
      Alert.alert('Hata', 'Lütfen bir metin girin');
      return;
    }

    setLoading(true);
    setError('');
    setStatus('Video oluşturuluyor...');

    try {
      // Video oluştur
      const createResult = await createVideo(textToUse);

      if (!createResult.success) {
        setError(createResult.error || 'Video oluşturulamadı');
        setLoading(false);
        return;
      }

      const videoId = createResult.videoId;
      setStatus('Video işleniyor, lütfen bekleyin...');

      // Video hazır olana kadar bekle
      const completionResult = await waitForVideoCompletion(videoId);

      if (completionResult.success) {
        setVideoUrl(completionResult.videoUrl);
        setThumbnailUrl(completionResult.thumbnailUrl);
        setStatus('✅ Video hazır!');
      } else {
        setError(completionResult.error || 'Video işleme başarısız oldu');
        setStatus('');
      }
    } catch (err) {
      setError(err.message || 'Bir hata oluştu');
      setStatus('');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenVideo = () => {
    if (videoUrl) {
      Linking.openURL(videoUrl).catch(err =>
        Alert.alert('Hata', 'Video açılamadı: ' + err.message)
      );
    }
  };

  const handleReset = () => {
    setText('');
    setVideoUrl(null);
    setThumbnailUrl(null);
    setStatus('');
    setError('');
  };

  // Maria video handlers
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < sentences.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(false);
    }
  };

  const handlePlayVideo = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
        await videoRef.current.playFromPositionAsync(0);
        setIsPlaying(true);
      }
    }
  };

  const handlePlaybackStatusUpdate = (status) => {
    if (status.didJustFinish) {
      setIsPlaying(false);
    }
  };

  // Pratik yapma modunu başlat
  const handleStartPractice = () => {
    setIsPracticeMode(true);
    setPracticeResult(null);
    setSpokenText('');
    setIsPlaying(false);
  };

  // Pratik modundan çık
  const handleExitPractice = () => {
    setIsPracticeMode(false);
    setPracticeResult(null);
    setSpokenText('');
    setIsRecordingPractice(false);
  };

  // Pratik için ses kaydı tamamlandığında
  const handlePracticeRecordingComplete = async (audioUri) => {
    setIsRecordingPractice(true);
    setError('');

    try {
      const result = await speechToText(audioUri);

      if (result.success) {
        const spoken = result.text;
        setSpokenText(spoken);

        // Benzerlik hesapla
        const similarity = calculateSimilarity(currentSentence.text, spoken);
        const wordComparison = compareWords(currentSentence.text, spoken);
        const feedback = getFeedbackMessage(similarity);

        setPracticeResult({
          similarity: similarity.toFixed(1),
          wordComparison,
          feedback,
          originalText: currentSentence.text,
          spokenText: spoken,
        });
      } else {
        setError(result.error || 'Ses metne çevrilemedi');
      }
    } catch (err) {
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setIsRecordingPractice(false);
    }
  };

  // Tekrar dene
  const handleTryAgain = () => {
    setPracticeResult(null);
    setSpokenText('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Avatar Uygulaması</Text>

        {/* Maria İngilizce Öğrenme Bölümü */}
        <View style={styles.mariaSection}>
          <Text style={styles.sectionTitle}>Maria</Text>

          {/* Video Container */}
          <View style={styles.videoContainer}>
            <Video
              ref={videoRef}
              source={currentSentence.video}
              style={styles.video}
              resizeMode="contain"
              shouldPlay={false}
              isLooping={false}
              onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
            />
          </View>

          {/* Content Card */}
          <View style={styles.card}>
            {/* Navigation and Text */}
            <View style={styles.textContainer}>
              {/* Left Arrow */}
              <TouchableOpacity
                style={[styles.arrowButton, currentIndex === 0 && styles.arrowButtonDisabled]}
                onPress={handlePrevious}
                disabled={currentIndex === 0}
              >
                <Text style={styles.arrowText}>←</Text>
              </TouchableOpacity>

              {/* Sentence Text */}
              <View style={styles.textBox}>
                <Text style={styles.sentenceText}>{currentSentence.text}</Text>
              </View>

              {/* Right Arrow */}
              <TouchableOpacity
                style={[styles.arrowButton, currentIndex === sentences.length - 1 && styles.arrowButtonDisabled]}
                onPress={handleNext}
                disabled={currentIndex === sentences.length - 1}
              >
                <Text style={styles.arrowText}>→</Text>
              </TouchableOpacity>
            </View>

            {/* Page Counter */}
            <Text style={styles.pageCounter}>{currentIndex + 1} / {sentences.length}</Text>

            {/* Play Button */}
            <TouchableOpacity style={styles.playButton} onPress={handlePlayVideo}>
              <Text style={styles.playButtonText}>
                {isPlaying ? '⏸ Maria Duraklatın' : '▶ Maria Okusun'}
              </Text>
            </TouchableOpacity>

            {/* Practice Button */}
            {!isPracticeMode && (
              <TouchableOpacity style={styles.practiceButton} onPress={handleStartPractice}>
                <Text style={styles.practiceButtonText}>🎤 Pratik Yap</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Practice Mode */}
          {isPracticeMode && (
            <View style={styles.practiceContainer}>
              <View style={styles.practiceHeader}>
                <Text style={styles.practiceTitle}>🎯 Pratik Modu</Text>
                <TouchableOpacity onPress={handleExitPractice}>
                  <Text style={styles.exitButton}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.practiceInstruction}>
                Aşağıdaki cümleyi İngilizce olarak söyleyin:
              </Text>

              <View style={styles.originalTextBox}>
                <Text style={styles.originalText}>{currentSentence.text}</Text>
              </View>

              {!practiceResult && (
                <AudioRecorder
                  onRecordingComplete={handlePracticeRecordingComplete}
                  isProcessing={isRecordingPractice}
                />
              )}

              {isRecordingPractice && (
                <View style={styles.processingContainer}>
                  <ActivityIndicator size="large" color="#8B5CF6" />
                  <Text style={styles.processingText}>Sesiniz analiz ediliyor...</Text>
                </View>
              )}

              {practiceResult && (
                <View style={styles.resultContainer}>
                  {/* Feedback Header */}
                  <View style={[styles.feedbackHeader, { backgroundColor: practiceResult.feedback.color }]}>
                    <Text style={styles.feedbackEmoji}>{practiceResult.feedback.emoji}</Text>
                    <Text style={styles.feedbackTitle}>{practiceResult.feedback.title}</Text>
                  </View>

                  {/* Similarity Score */}
                  <View style={styles.scoreContainer}>
                    <Text style={styles.scoreLabel}>Doğruluk Oranı</Text>
                    <Text style={styles.scoreValue}>{practiceResult.similarity}%</Text>
                  </View>

                  {/* Feedback Message */}
                  <Text style={styles.feedbackMessage}>{practiceResult.feedback.message}</Text>

                  {/* Comparison */}
                  <View style={styles.comparisonContainer}>
                    <View style={styles.comparisonRow}>
                      <Text style={styles.comparisonLabel}>Beklenen:</Text>
                      <Text style={styles.comparisonText}>{practiceResult.originalText}</Text>
                    </View>
                    <View style={styles.comparisonRow}>
                      <Text style={styles.comparisonLabel}>Söylediğiniz:</Text>
                      <Text style={styles.comparisonText}>{practiceResult.spokenText}</Text>
                    </View>
                  </View>

                  {/* Word Stats */}
                  <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{practiceResult.wordComparison.correctCount}</Text>
                      <Text style={styles.statLabel}>Doğru Kelime</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{practiceResult.wordComparison.incorrect.length}</Text>
                      <Text style={styles.statLabel}>Yanlış Kelime</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{practiceResult.wordComparison.totalWords}</Text>
                      <Text style={styles.statLabel}>Toplam Kelime</Text>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.tryAgainButton} onPress={handleTryAgain}>
                      <Text style={styles.tryAgainButtonText}>🔄 Tekrar Dene</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.exitPracticeButton} onPress={handleExitPractice}>
                      <Text style={styles.exitPracticeButtonText}>✓ Tamamla</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Avatar Video Oluşturma Bölümü */}
        <Text style={styles.sectionTitle}>🎥 Avatar Video Oluştur</Text>

        {/* Ses Kaydı Bileşeni */}
        <AudioRecorder
          onRecordingComplete={handleRecordingComplete}
          isProcessing={isProcessingAudio}
        />

        {/* Input Alanı */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Avatarın söylemesini istediğiniz metni girin:</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Örn: Merhaba, ben bir avatar'ım!"
            placeholderTextColor="#999"
            value={text}
            onChangeText={setText}
            multiline
            editable={!loading}
            maxLength={500}
          />
          <Text style={styles.charCount}>{text.length}/500</Text>
        </View>

        {/* Butonlar */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.createButton, loading && styles.buttonDisabled]}
            onPress={handleCreateVideo}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>🎥 Video Oluştur</Text>
            )}
          </TouchableOpacity>

          {videoUrl && (
            <TouchableOpacity
              style={[styles.button, styles.openButton]}
              onPress={handleOpenVideo}
            >
              <Text style={styles.buttonText}>🔗 Videoyu Aç</Text>
            </TouchableOpacity>
          )}

          {(videoUrl || error) && (
            <TouchableOpacity
              style={[styles.button, styles.resetButton]}
              onPress={handleReset}
            >
              <Text style={styles.buttonText}>🔄 Sıfırla</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Durum Mesajı */}
        {status && (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        )}

        {/* Hata Mesajı */}
        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>❌ {error}</Text>
          </View>
        )}

        {/* Thumbnail */}
        {thumbnailUrl && (
          <View style={styles.thumbnailSection}>
            <Text style={styles.label}>Thumbnail:</Text>
            <Image
              source={{ uri: thumbnailUrl }}
              style={styles.thumbnail}
              resizeMode="contain"
            />
          </View>
        )}

        {/* Video URL */}
        {videoUrl && (
          <View style={styles.urlSection}>
            <Text style={styles.label}>Video URL:</Text>
            <Text style={styles.urlText} selectable>
              {videoUrl}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  mariaSection: {
    marginBottom: 30,
  },
  divider: {
    height: 2,
    backgroundColor: '#ddd',
    marginVertical: 30,
  },
  videoContainer: {
    width: width - 40,
    height: 300,
    backgroundColor: '#000',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    alignSelf: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  card: {
    width: width - 40,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignSelf: 'center',
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  arrowButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  arrowText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  textBox: {
    flex: 1,
    marginHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sentenceText: {
    fontSize: 16,
    color: '#1F2937',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
  },
  pageCounter: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 15,
  },
  playButton: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  practiceButton: {
    backgroundColor: '#10B981',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  practiceButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  practiceContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
  },
  practiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  practiceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  exitButton: {
    fontSize: 24,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  practiceInstruction: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
    textAlign: 'center',
  },
  originalTextBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#8B5CF6',
  },
  originalText: {
    fontSize: 16,
    color: '#1F2937',
    textAlign: 'center',
    fontWeight: '500',
  },
  processingContainer: {
    alignItems: 'center',
    padding: 30,
  },
  processingText: {
    marginTop: 15,
    fontSize: 14,
    color: '#6B7280',
  },
  resultContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  feedbackEmoji: {
    fontSize: 32,
    marginRight: 10,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#8B5CF6',
  },
  feedbackMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  comparisonContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  comparisonRow: {
    marginBottom: 10,
  },
  comparisonLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 5,
  },
  comparisonText: {
    fontSize: 14,
    color: '#1F2937',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 15,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B5CF6',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  tryAgainButton: {
    flex: 1,
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  tryAgainButtonText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  exitPracticeButton: {
    flex: 1,
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  exitPracticeButtonText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  textInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#333',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
    textAlign: 'right',
  },
  buttonContainer: {
    marginBottom: 20,
    gap: 10,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  createButton: {
    backgroundColor: '#4CAF50',
  },
  openButton: {
    backgroundColor: '#2196F3',
  },
  resetButton: {
    backgroundColor: '#FF9800',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statusBox: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  statusText: {
    color: '#2E7D32',
    fontSize: 14,
    fontWeight: '500',
  },
  errorBox: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  errorText: {
    color: '#C62828',
    fontSize: 14,
    fontWeight: '500',
  },
  thumbnailSection: {
    marginBottom: 20,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  urlSection: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  urlText: {
    fontSize: 12,
    color: '#2196F3',
    fontFamily: 'monospace',
  },
});

