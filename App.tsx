import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

// CHILD COMPONENT
function MenuCard(props: {
  title: string;
  description: string;
  color: string;
}) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: props.color }]}>
      <Text style={styles.cardTitle}>{props.title}</Text>

      <Text style={styles.cardDesc}>{props.description}</Text>
    </TouchableOpacity>
  );
}

// PARENT COMPONENT
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>📱 Dashboard App</Text>

      <Text style={styles.subheading}>
        Contoh Parent dan Child Component dengan Props
      </Text>

      {/* CHILD COMPONENT */}
      <MenuCard
        title="Profil"
        description="Melihat data pengguna"
        color="#3b82f6"
      />

      <MenuCard
        title="Settings"
        description="Mengatur aplikasi"
        color="#8b5cf6"
      />

      <MenuCard
        title="Notifikasi"
        description="Melihat pesan terbaru"
        color="#f59e0b"
      />

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },

  subheading: {
    fontSize: 15,
    color: '#d1d5db',
    marginBottom: 30,
  },

  card: {
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 6,
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },

  cardDesc: {
    fontSize: 16,
    color: '#f3f4f6',
  },
});