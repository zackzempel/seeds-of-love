import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getVerseWeek, VERSE_WEEKS } from '../constants/scripture';

export default function HomeScreen() {
  const [familyName, setFamilyName] = useState('');
  const verse = VERSE_WEEKS[getVerseWeek()];

  useEffect(() => {
    AsyncStorage.getItem('familyName').then(name => {
      if (name) setFamilyName(name);
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.appName}>Seeds of Love</Text>
        {familyName ? (
          <Text style={styles.familyName}>The {familyName} Family</Text>
        ) : null}
      </View>

      <View style={styles.middle}>
        <Text style={styles.tonightLabel}>Tonight's verse</Text>
        <Text style={styles.reference}>{verse.reference}</Text>
        <Text style={styles.preview} numberOfLines={2}>
          {verse.text.split('\n')[0]}...
        </Text>
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.beginBtn}
          onPress={() => router.push('/verse')}
          activeOpacity={0.85}
        >
          <Text style={styles.beginText}>Begin Tonight</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => router.push('/settings')}
          activeOpacity={0.7}
        >
          <Text style={styles.settingsText}>Settings</Text>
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
  top: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: '300',
    color: '#c9a84c',
    letterSpacing: 2,
    marginBottom: 8,
  },
  familyName: {
    fontSize: 16,
    color: '#f5f0e8',
    opacity: 0.7,
    letterSpacing: 1,
  },
  middle: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  tonightLabel: {
    fontSize: 13,
    color: '#c9a84c',
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginBottom: 16,
    opacity: 0.8,
  },
  reference: {
    fontSize: 18,
    color: '#f5f0e8',
    marginBottom: 16,
    opacity: 0.9,
  },
  preview: {
    fontSize: 20,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 30,
    opacity: 0.6,
    fontStyle: 'italic',
  },
  bottom: {
    alignItems: 'center',
    gap: 16,
  },
  beginBtn: {
    backgroundColor: '#c9a84c',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  beginText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d1b2a',
    letterSpacing: 0.5,
  },
  settingsBtn: {
    paddingVertical: 12,
  },
  settingsText: {
    fontSize: 15,
    color: '#f5f0e8',
    opacity: 0.4,
    letterSpacing: 1,
  },
});
