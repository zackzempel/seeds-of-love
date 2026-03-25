import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [familyName, setFamilyName] = useState('');
  const [familyPrayer, setFamilyPrayer] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    AsyncStorage.multiGet(['familyName', 'familyPrayer']).then(pairs => {
      const name = pairs.find(p => p[0] === 'familyName')?.[1];
      const prayer = pairs.find(p => p[0] === 'familyPrayer')?.[1];
      if (name) setFamilyName(name);
      if (prayer) setFamilyPrayer(prayer);
    });
  }, []);

  async function save() {
    await AsyncStorage.multiSet([
      ['familyName', familyName],
      ['familyPrayer', familyPrayer],
    ]);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Settings</Text>

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Your Family Name</Text>
        <Text style={styles.fieldHint}>Used in blessings: "God bless the ___ family."</Text>
        <TextInput
          style={styles.input}
          value={familyName}
          onChangeText={setFamilyName}
          placeholder="e.g. Johnson"
          placeholderTextColor="rgba(245,240,232,0.3)"
          autoCorrect={false}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Our Family Prayer</Text>
        <Text style={styles.fieldHint}>
          A prayer your family has used for years, or one you'd like to pass on. Optional.
        </Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={familyPrayer}
          onChangeText={setFamilyPrayer}
          placeholder="Type your family's prayer here..."
          placeholderTextColor="rgba(245,240,232,0.3)"
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>
          {saved ? '✓ Saved' : 'Save'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#0d1b2a',
  },
  container: {
    paddingHorizontal: 32,
    paddingVertical: 60,
    gap: 28,
  },
  backBtn: {
    marginBottom: 8,
  },
  backText: {
    fontSize: 16,
    color: '#c9a84c',
    opacity: 0.8,
  },
  title: {
    fontSize: 28,
    color: '#f5f0e8',
    fontWeight: '300',
    letterSpacing: 1,
    marginBottom: 8,
  },
  field: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 14,
    color: '#c9a84c',
    textTransform: 'uppercase',
    letterSpacing: 2,
    opacity: 0.8,
  },
  fieldHint: {
    fontSize: 13,
    color: '#f5f0e8',
    opacity: 0.4,
    lineHeight: 20,
  },
  input: {
    backgroundColor: 'rgba(245,240,232,0.06)',
    borderColor: 'rgba(201,168,76,0.25)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#f5f0e8',
    fontSize: 17,
  },
  textArea: {
    minHeight: 140,
    lineHeight: 26,
  },
  saveBtn: {
    backgroundColor: '#c9a84c',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d1b2a',
  },
});
