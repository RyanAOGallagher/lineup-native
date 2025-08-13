import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { ArrowLeft } from 'lucide-react-native';
import React from 'react';

export default function SigninScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignin = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Navigate to profile page or refresh current if already there
      // Check if current route is profile, if so, replace, otherwise push
      if (router.canGoBack()) {
        router.back(); // Go back if there's a history (e.g., from profile)
      } else {
        router.replace('/profile'); // Default to profile if no back history
      }
      // A more robust solution might involve an auth listener to update UI globally
      // For now, this simply navigates. The profile screen's own logic
      // should ideally re-check auth state upon focus or via a listener.
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unknown error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace('/profile')
            }
          >
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>

          <Typography variant="h2" bold style={styles.title}>
            Welcome Back!
          </Typography>

          <Typography
            variant="body"
            color={colors.tabIconDefault}
            style={styles.subtitle}
          >
            Sign in to continue your festival journey.
          </Typography>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Typography variant="bodySmall" color={colors.tabIconDefault}>
                Email
              </Typography>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.card, color: colors.text },
                ]}
                placeholder="Enter your email"
                placeholderTextColor={colors.tabIconDefault}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Typography variant="bodySmall" color={colors.tabIconDefault}>
                Password
              </Typography>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.card, color: colors.text },
                ]}
                placeholder="Enter your password"
                placeholderTextColor={colors.tabIconDefault}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {error && (
              <Typography
                variant="bodySmall"
                color={colors.error}
                style={styles.error}
              >
                {error}
              </Typography>
            )}

            <Button
              title="Sign In"
              onPress={handleSignin}
              loading={loading}
              style={styles.submitButton}
            />

            <TouchableOpacity
              style={styles.signupLink}
              onPress={() => router.push('/signup')}
            >
              <Typography variant="body" color={colors.primary}>
                Don't have an account? Sign up
              </Typography>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  backButton: {
    marginBottom: 24,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 32,
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    gap: 8,
  },
  input: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  error: {
    textAlign: 'center',
  },
  submitButton: {
    marginTop: 8,
  },
  signupLink: {
    alignItems: 'center',
    marginTop: 16,
  },
});
