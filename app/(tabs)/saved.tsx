import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import { Bookmark } from 'lucide-react-native';

export default function SavedScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Bookmark size={24} color={colors.text} />
        <Typography variant="h2" bold style={styles.title}>
          Saved
        </Typography>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.emptyState}>
          <Typography
            variant="body"
            color={colors.tabIconDefault}
            style={styles.emptyStateText}
          >
            Your saved festivals will appear here
          </Typography>
          <Typography
            variant="bodySmall"
            color={colors.tabIconDefault}
            style={styles.emptyStateSubtext}
          >
            Tap the bookmark icon on any festival to save it
          </Typography>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    marginLeft: 12,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  emptyStateText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    textAlign: 'center',
  },
});
