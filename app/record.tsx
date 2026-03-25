import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useState, useRef } from 'react';
import { Audio } from 'expo-av';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';

type RecordState = 'idle' | 'recording' | 'done';

export default function RecordScreen() {
  const [state, setState] = useState<RecordState>('idle');
  const [duration, setDuration] = useState(0);
  const [uri, setUri] = useState<string | null>(null);
  const recording = useRef<Audio.Recording | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  async function startRecording() {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      recording.current = rec;
      setState('recording');
      setDuration(0);
      timer.current = setInterval(() => setDuration(d => d + 1), 1000);
    } catch (e) {
      console.error('Record error:', e);
    }
  }

  async function stopRecording() {
    if (!recording.current) return;
    if (timer.current) clearInterval(timer.current);
    await recording.current.stopAndUnloadAsync();
    const fileUri = recording.current.getURI();
    recording.current = null;
    setUri(fileUri ?? null);
    setState('done');
  }

  async function saveToPhone() {
    if (!uri) return;
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status === 'granted') {
      await MediaLibrary.saveToLibraryAsync(uri);
    }
    router.push('/blessing');
  }

  async function sharePrayer() {
    if (!uri) return;
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, {
        mimeType: 'audio/m4a',
        dialogTitle: 'Share this prayer 💌',
      });
    }
  }

  const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {state === 'idle' ? 'Record Your Prayer' : state === 'recording' ? 'Recording...' : 'Prayer Saved'}
      </Text>

      <View style={styles.middle}>
        {state === 'idle' && (
          <Text style={styles.hint}>
            When you're ready,{'\n'}press the button and pray.
          </Text>
        )}

        {state === 'recording' && (
          <>
            <View style={styles.recordingIndicator} />
            <Text style={styles.duration}>{formatDuration(duration)}</Text>
            <Text style={styles.hint}>Listening...</Text>
          </>
        )}

        {state === 'done' && (
          <Text style={styles.doneText}>
            Beautiful.{'\n'}That prayer was {formatDuration(duration)} long.
          </Text>
        )}
      </View>

      <View style={styles.bottom}>
        {state === 'idle' && (
          <>
            <TouchableOpacity style={styles.recordBtn} onPress={startRecording}>
              <Text style={styles.recordBtnText}>🎙 Start Recording</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.skipLink} onPress={() => router.push('/blessing')}>
              <Text style={styles.skipLinkText}>Continue without recording</Text>
            </TouchableOpacity>
          </>
        )}

        {state === 'recording' && (
          <TouchableOpacity style={styles.stopBtn} onPress={stopRecording}>
            <Text style={styles.stopBtnText}>■ Stop</Text>
          </TouchableOpacity>
        )}

        {state === 'done' && (
          <>
            <TouchableOpacity style={styles.shareBtn} onPress={sharePrayer}>
              <Text style={styles.shareBtnText}>Share this prayer 💌</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={saveToPhone}>
              <Text style={styles.saveBtnText}>Save to phone</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.skipLink} onPress={() => router.push('/blessing')}>
              <Text style={styles.skipLinkText}>Continue →</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1b2a',
    paddingHorizontal: 32,
    paddingVertical: 60,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 13,
    color: '#c9a84c',
    textTransform: 'uppercase',
    letterSpacing: 3,
    opacity: 0.8,
    textAlign: 'center',
  },
  middle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
  },
  recordingIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#e84040',
    opacity: 0.9,
  },
  duration: {
    fontSize: 48,
    color: '#f5f0e8',
    fontWeight: '200',
    letterSpacing: 2,
  },
  hint: {
    fontSize: 20,
    color: '#f5f0e8',
    opacity: 0.5,
    textAlign: 'center',
    lineHeight: 30,
    fontStyle: 'italic',
  },
  doneText: {
    fontSize: 26,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 40,
    fontWeight: '300',
  },
  bottom: {
    alignItems: 'center',
    gap: 14,
  },
  recordBtn: {
    backgroundColor: '#c9a84c',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  recordBtnText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#0d1b2a',
  },
  stopBtn: {
    backgroundColor: 'rgba(232,64,64,0.15)',
    borderColor: '#e84040',
    borderWidth: 1.5,
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  stopBtnText: {
    fontSize: 19,
    color: '#e84040',
    fontWeight: '500',
  },
  shareBtn: {
    backgroundColor: '#c9a84c',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  shareBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d1b2a',
  },
  saveBtn: {
    borderColor: '#c9a84c',
    borderWidth: 1.5,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 17,
    color: '#c9a84c',
    fontWeight: '500',
  },
  skipLink: {
    paddingVertical: 12,
  },
  skipLinkText: {
    fontSize: 15,
    color: '#f5f0e8',
    opacity: 0.4,
  },
});
