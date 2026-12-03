import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.logoBox}>
              <Text style={styles.logoText}>CS</Text>
            </View>
            <View style={styles.headerTextBox}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationText}>Hostel Block C, North Campus</Text>
          </View>
        </View>

        {/* search - not wired up yet, just the input */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, pens, snacks, bottles..."
            placeholderTextColor="#8a8f98"
          />
        </View>

        {/* categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Everything you need between lectures, labs and late night study sessions.
            Pick a category to browse stationery, snacks, study gear, water bottles and
            hostel room essentials.
          </Text>
          <Text style={styles.sectionText}>
            Categories will show up here soon. For now, have a look around!
          </Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>5</Text>
            <Text style={styles.infoLabel}>Categories</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>9am - 9pm</Text>
            <Text style={styles.infoLabel}>Store timings</Text>
          </View>
        </View>

        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>Exam week tip</Text>
          <Text style={styles.noteText}>
            Stock up on blue pens and highlighters early, they run out fast before
            mid-terms.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    backgroundColor: '#1e3a8a',
    borderRadius: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#facc15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  headerTextBox: {
    flex: 1,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tagline: {
    fontSize: 14,
    color: '#c7d2fe',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#3b5bb5',
  },
  locationLabel: {
    fontSize: 13,
    color: '#c7d2fe',
    marginRight: 6,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
  },
  searchBox: {
    marginTop: 16,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d6dbe6',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4b5563',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  infoNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  infoLabel: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  noteBox: {
    marginTop: 20,
    backgroundColor: '#fef9c3',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#facc15',
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#713f12',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#713f12',
  },
});
