import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getPrayerPrompt, LORDS_PRAYER } from '../constants/scripture';
import { useEffect } from 'react';

type PrayerMode = 'select' | 'guided' | 'lords' | 'family';

export default function PrayerScreen() {
  const [mode, setMode] = useState<PrayerMode>('select');
  const [familyPrayer, setFamilyPrayer] = useState('');
  const [lordsLine, setLordsLine] = useState(0);
  const prompt = getPrayerPrompt();

  useEffect(() => {
    AsyncStorage.getItem('familyPrayer').then(p => {
      if (p) setFamilyPrayer(p);
    });
  }, []);

  if (mode === 'select') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Time to Pray</Text>

        <View style={styles.middle}>
          <Text style={styles.question}>
            Is there someone you'd like to pray for tonight?
          </Text>
          <Text style={styles.pause}>Take a moment.{'\n'}There's no rush.</Text>
        </View>

        <View style={styles.modeList}>
          <TouchableOpacity style={styles.modeBtn} onPress={() => setMode('guided')}>
            <Text style={styles.modeBtnText}>A guided prayer prompt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modeBtn} onPress={() => setMode('lords')}>
            <Text style={styles.modeBtnText}>The Lord's Prayer</Text>
          </TouchableOpacity>
          {familyPrayer ? (
            <TouchableOpacity style={styles.modeBtn} onPress={() => setMode('family')}>
              <Text style={styles.modeBtnText}>Our Family Prayer</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={[styles.modeBtn, styles.skipBtn]}
            onPress={() => router.push('/record')}
          >
            <Text style={[styles.modeBtnText, styles.skipText]}>
              Record our prayer 🎙
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (mode === 'guided') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Tonight's Prayer</Text>
        <View style={styles.middle}>
          <Text style={styles.prayerPromptText}>{prompt}</Text>
          <Text style={styles.pause}>Pray together in your own words.</Text>
        </View>
        <View style={styles.bottom}>
          <TouchableOpacity style={styles.recordBtn} onPress={() => router.push('/record')}>
            <Text style={styles.recordText}>🎙 Record this prayer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipLink} onPress={() => router.push('/blessing')}>
            <Text style={styles.skipLinkText}>Continue without recording</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (mode === 'lords') {
    const isLast = lordsLine >= LORDS_PRAYER.length - 1;
    return (
      <View style={styles.container}>
        <Text style={styles.label}>The Lord's Prayer</Text>
        <View style={styles.middle}>
          <Text style={styles.lordsText}>{LORDS_PRAYER[lordsLine]}</Text>
          {lordsLine < LORDS_PRAYER.length - 1 ? (
            <Text style={styles.pause}>Say this line together, then tap.</Text>
          ) : null}
        </View>
        <View style={styles.bottom}>
          {isLast ? (
            <>
              <TouchableOpacity style={styles.recordBtn} onPress={() => router.push('/record')}>
                <Text style={styles.recordText}>🎙 Record this prayer</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.skipLink} onPress={() => router.push('/blessing')}>
                <Text style={styles.skipLinkText}>Continue →</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.nextBtn}
              onPress={() => setLordsLine(l => l + 1)}
            >
              <Text style={styles.nextText}>Next line →</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  if (mode === 'family') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Our Family Prayer</Text>
        <ScrollView contentContainerStyle={styles.scrollMiddle}>
          <Text style={styles.familyPrayerText}>{familyPrayer}</Text>
        </ScrollView>
        <View style={styles.bottom}>
          <TouchableOpacity style={styles.recordBtn} onPress={() => router.push('/record')}>
            <Text style={styles.recordText}>🎙 Record this prayer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipLink} onPress={() => router.push('/blessing')}>
            <Text style={styles.skipLinkText}>Continue →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return null;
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
    gap: 28,
    paddingVertical: 20,
  },
  scrollMiddle: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  question: {
    fontSize: 26,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 40,
    fontWeight: '300',
  },
  pause: {
    fontSize: 16,
    color: '#f5f0e8',
    opacity: 0.45,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  prayerPromptText: {
    fontSize: 28,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 42,
    fontWeight: '300',
  },
  lordsText: {
    fontSize: 26,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 40,
    fontWeight: '300',
    fontStyle: 'italic',
  },
  familyPrayerText: {
    fontSize: 22,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 36,
    fontWeight: '300',
    fontStyle: 'italic',
  },
  modeList: {
    gap: 12,
  },
  modeBtn: {
    borderColor: 'rgba(201,168,76,0.4)',
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  modeBtnText: {
    fontSize: 17,
    color: '#f5f0e8',
    opacity: 0.85,
  },
  skipBtn: {
    borderColor: 'rgba(245,240,232,0.2)',
    marginTop: 4,
  },
  skipText: {
    opacity: 0.55,
  },
  bottom: {
    alignItems: 'center',
    gap: 16,
  },
  recordBtn: {
    backgroundColor: 'rgba(201,168,76,0.15)',
    borderColor: '#c9a84c',
    borderWidth: 1.5,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  recordText: {
    fontSize: 18,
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
  },
});
