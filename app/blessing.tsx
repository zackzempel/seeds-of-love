import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { getBlessing } from '../constants/scripture';

export default function BlessingScreen() {
  const blessing = getBlessing();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>A Blessing</Text>

      <View style={styles.middle}>
        <Text style={styles.intro}>
          Read these words over your child.
        </Text>
        <Text style={styles.blessingText}>{blessing}</Text>
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.goodnightBtn}
          onPress={() => router.replace('/')}
          activeOpacity={0.85}
        >
          <Text style={styles.goodnightText}>Goodnight 🌙</Text>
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
    gap: 36,
  },
  intro: {
    fontSize: 17,
    color: '#f5f0e8',
    opacity: 0.45,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 26,
  },
  blessingText: {
    fontSize: 30,
    color: '#f5f0e8',
    textAlign: 'center',
    lineHeight: 48,
    fontWeight: '300',
    letterSpacing: 0.3,
  },
  bottom: {
    alignItems: 'center',
  },
  goodnightBtn: {
    backgroundColor: '#c9a84c',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 50,
    width: '100%',
    alignItems: 'center',
  },
  goodnightText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d1b2a',
    letterSpacing: 0.5,
  },
});
