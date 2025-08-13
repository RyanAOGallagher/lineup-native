import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import {
  Calendar,
  Heart,
  Clock,
  Settings,
  Bell,
  Moon,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react-native';
import { useState, useEffect } from 'react';
import React from 'react';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';

export default function ProfileScreen() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [fullName, setFullName] = useState<string>('Guest User');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        setCurrentUser(session.user);
        setFullName(session.user.user_metadata?.full_name || 'User');
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          setCurrentUser(session.user);
          setFullName(session.user.user_metadata?.full_name || 'User');
        } else {
          setCurrentUser(null);
          setFullName('Guest User');
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const menuItems = [
    {
      icon: <Calendar size={24} color={colors.primary} />,
      title: 'Saved Events',
      subtitle: '5 upcoming events',
    },
    {
      icon: <Heart size={24} color={colors.primary} />,
      title: 'Favorite Artists',
      subtitle: '12 artists',
    },
    {
      icon: <Clock size={24} color={colors.primary} />,
      title: 'Recent Festivals',
      subtitle: '3 attended',
    },
  ];

  const settingsItems = [
    {
      icon: <Bell size={24} color={colors.tabIconDefault} />,
      title: 'Notifications',
      toggle: true,
      value: notificationsEnabled,
      onToggle: () => setNotificationsEnabled(!notificationsEnabled),
    },
    {
      icon: <Moon size={24} color={colors.tabIconDefault} />,
      title: 'Dark Mode',
      toggle: true,
      value: colorScheme === 'dark',
      onToggle: toggleColorScheme,
    },
    {
      icon: <Settings size={24} color={colors.tabIconDefault} />,
      title: 'Account Settings',
      toggle: false,
    },
  ];

  if (!session) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/')}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.loginContainer}>
          <Typography variant="h2" bold style={styles.loginTitle}>
            Welcome!
          </Typography>
          <Typography
            variant="body"
            color={colors.tabIconDefault}
            style={styles.loginSubtitle}
          >
            Sign in to track your favorite festivals and get personalized
            recommendations
          </Typography>

          <Image
            source={{
              uri: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
            }}
            style={styles.loginImage}
          />

          <Button
            title="Sign In"
            style={styles.signInButton}
            onPress={() => router.push('/signin')}
          />

          <Button
            title="Create Account"
            variant="outline"
            style={styles.createAccountButton}
            onPress={() => router.push('/signup')}
          />

          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => {
              /* Potentially set a guest state or allow limited access */
            }}
          >
            <Typography variant="body" color={colors.tabIconDefault}>
              Skip for now
            </Typography>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/')}
      >
        <ChevronLeft size={24} color={colors.text} />
      </TouchableOpacity>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Image
            source={{
              uri:
                currentUser?.user_metadata?.avatar_url ||
                'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
            }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Typography variant="h2" bold color={colors.text}>
              {fullName}
            </Typography>
            <Typography variant="body" color={colors.tabIconDefault}>
              Festival Enthusiast
            </Typography>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={[styles.statItem, { backgroundColor: colors.card }]}>
            <Typography variant="h3" bold color={colors.primary}>
              12
            </Typography>
            <Typography variant="bodySmall" color={colors.tabIconDefault}>
              Festivals
            </Typography>
          </View>
          <View style={[styles.statItem, { backgroundColor: colors.card }]}>
            <Typography variant="h3" bold color={colors.primary}>
              34
            </Typography>
            <Typography variant="bodySmall" color={colors.tabIconDefault}>
              Reviews
            </Typography>
          </View>
          <View style={[styles.statItem, { backgroundColor: colors.card }]}>
            <Typography variant="h3" bold color={colors.primary}>
              5
            </Typography>
            <Typography variant="bodySmall" color={colors.tabIconDefault}>
              Saved
            </Typography>
          </View>
        </View>

        <View style={styles.section}>
          <Typography variant="h3" semibold style={styles.sectionTitle}>
            My Activities
          </Typography>

          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, { backgroundColor: colors.card }]}
            >
              <View style={styles.menuIcon}>{item.icon}</View>
              <View style={styles.menuContent}>
                <Typography variant="body" semibold color={colors.text}>
                  {item.title}
                </Typography>
                <Typography variant="bodySmall" color={colors.tabIconDefault}>
                  {item.subtitle}
                </Typography>
              </View>
              <ChevronRight size={20} color={colors.tabIconDefault} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Typography variant="h3" semibold style={styles.sectionTitle}>
            Settings
          </Typography>

          {settingsItems.map((item, index) => (
            <View
              key={index}
              style={[styles.menuItem, { backgroundColor: colors.card }]}
            >
              <View style={styles.menuIcon}>{item.icon}</View>
              <View style={styles.menuContent}>
                <Typography variant="body" semibold color={colors.text}>
                  {item.title}
                </Typography>
              </View>
              {item.toggle ? (
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#FFFFFF"
                />
              ) : (
                <ChevronRight size={20} color={colors.tabIconDefault} />
              )}
            </View>
          ))}

          <TouchableOpacity
            style={[
              styles.menuItem,
              { backgroundColor: colors.card, marginTop: 16 },
            ]}
            onPress={handleSignOut}
          >
            <View style={styles.menuIcon}>
              <LogOut size={24} color={colors.error} />
            </View>
            <View style={styles.menuContent}>
              <Typography variant="body" semibold color={colors.error}>
                Sign Out
              </Typography>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  loginTitle: {
    marginBottom: 8,
  },
  loginSubtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  loginImage: {
    width: 240,
    height: 240,
    borderRadius: 120,
    marginBottom: 32,
  },
  signInButton: {
    width: '100%',
    marginBottom: 12,
  },
  createAccountButton: {
    width: '100%',
    marginBottom: 24,
  },
  skipButton: {
    padding: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  backButton: {
    padding: 16,
    marginBottom: 8,
  },
});
