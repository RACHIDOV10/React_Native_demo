import { View, Text, StyleSheet } from 'react-native';

export default function BookShelfFooter() {
  return (
    <View style={styles.container}>
      <Text style={styles.footerText}>© 2026 BookShelf</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EE9972',
    paddingVertical: 16,
    marginBottom: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    color: 'black',
  },
});
