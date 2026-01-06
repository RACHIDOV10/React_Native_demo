import { ScrollView, Text, StyleSheet } from 'react-native';

export default function WelcomeScreen() {
  return (
    <ScrollView
      style={styles.screenContainer}
      contentContainerStyle={styles.contentContainer}
      indicatorStyle="white"
    >
      <Text style={styles.title}>Bienvenue sur BookShelf</Text>

      <Text style={styles.description}>
        BookShelf est une application conçue pour les amateurs de lecture.
        Elle vous permet d’explorer, organiser et gérer vos livres préférés
        dans une interface simple, moderne et agréable à utiliser.
        {"\n\n"}
        Grâce à son design épuré et à une navigation fluide, BookShelf vous
        accompagne dans votre expérience de lecture au quotidien.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#333333',
  },
  contentContainer: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    color: '#EDEFEE',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 24,
  },
});
