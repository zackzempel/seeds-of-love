import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { getVerseWeek, VERSE_WEEKS } from '../constants/scripture';

export default function RepeatScreen() {
  const verse = VERSE_WEEKS[getVerseWeek()];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Say It Together</Text>

      <View style={styles.middle}>
        <Text style={styles.prompt}>
          Let's say it together.
        </Text>
        <Text style={styles.verseText}>{verse.text}</Text>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.hint}>
          Say it slowly.{'\n'}There's no rush.
        </Text>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/prayer')}
          activeOpacity={0.85}
        >
          <Text style={styles.nextText}>Now let's pray →</Text>
        </TouchableOpacity>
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
    gap: 32,
  },
  prompt: {
    fontSize: 22,
    color: '#f5f0e8',
    textAlign: 'center',
    opacity: 0.6,
    fontStyle: 'italic',
  },
  verseText: {
    fontSize: 26,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 42,
    fontWeight: '300',
    letterSpacing: 0.3,
  },
  bottom: {
    alignItems: 'center',
    gap: 24,
  },
  hint: {
    fontSize: 15,
    color: '#f5f0e8',
    opacity: 0.4,
    textAlign: 'center',
    lineHeight: 22,
  },
  nextBtn: {
    backgroundColor: 'transparent',
    borderColor: '#c9a84c',
    borderWidth: 1.5,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  nextText: {
    fontSize: 18,
    color: '#c9a84c',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
