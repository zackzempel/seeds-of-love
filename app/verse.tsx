import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { getVerseWeek, getNightOfWeek, getVerseDisplay, VERSE_WEEKS } from '../constants/scripture';

export default function VerseScreen() {
  const weekIndex = getVerseWeek();
  const night = getNightOfWeek();
  const verse = VERSE_WEEKS[weekIndex];
  const displayText = getVerseDisplay(verse, night);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tonight's Verse</Text>

      <View style={styles.verseCard}>
        <Text style={styles.reference}>{verse.reference}</Text>
        {displayText ? (
          <Text style={styles.verseText}>{displayText}</Text>
        ) : (
          <Text style={styles.hiddenPrompt}>
            Can you remember it?{'\n'}Say it together.
          </Text>
        )}
      </View>

      <View style={styles.bottom}>
        <Text style={styles.prompt}>
          Read this verse together.{'\n'}Take your time.
        </Text>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push('/repeat')}
          activeOpacity={0.85}
        >
          <Text style={styles.nextText}>We're Ready →</Text>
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
  verseCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  reference: {
    fontSize: 16,
    color: '#c9a84c',
    marginBottom: 28,
    letterSpacing: 1,
    opacity: 0.9,
  },
  verseText: {
    fontSize: 28,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 44,
    fontWeight: '300',
    letterSpacing: 0.3,
  },
  hiddenPrompt: {
    fontSize: 24,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 38,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  bottom: {
    alignItems: 'center',
    gap: 24,
  },
  prompt: {
    fontSize: 16,
    color: '#f5f0e8',
    opacity: 0.5,
    textAlign: 'center',
    lineHeight: 24,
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
