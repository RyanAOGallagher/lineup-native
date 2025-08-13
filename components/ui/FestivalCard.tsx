import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { Typography } from './Typography';
import Colors from '@/constants/Colors';
import { formatDistance } from 'date-fns';
import { Calendar, MapPin, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Festival } from '@/types/festival';
import React from 'react';
import { useColorScheme } from '@/contexts/ColorSchemeContext';

interface FestivalCardProps {
  festival: Festival;
  variant?: 'default' | 'compact';
}

export function FestivalCard({
  festival,
  variant = 'default',
}: FestivalCardProps) {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];

  const handlePress = () => {
    router.push(`/festival/${festival.id}`);
  };

  const startDate = new Date(festival.startDate);
  const isUpcoming = startDate > new Date();

  if (variant === 'compact') {
    return (
      <TouchableOpacity
        style={[styles.compactContainer, { backgroundColor: colors.card }]}
        onPress={handlePress}
      >
        <Image source={{ uri: festival.image }} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <Typography variant="bodySmall" semibold numberOfLines={1}>
            {festival.name}
          </Typography>
          <View style={styles.compactInfo}>
            <Calendar size={12} color={colors.tabIconDefault} />
            <Typography
              variant="caption"
              color={colors.tabIconDefault}
              style={styles.infoText}
            >
              {new Date(festival.startDate).toLocaleDateString()}
            </Typography>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.card }]}
      onPress={handlePress}
    >
      <Image source={{ uri: festival.image }} style={styles.image} />

      {isUpcoming && (
        <View style={[styles.badge, { backgroundColor: colors.accent }]}>
          <Typography variant="caption" semibold color="#FFFFFF">
            {formatDistance(startDate, new Date(), { addSuffix: true })}
          </Typography>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.universityRow}>
          <Typography variant="caption" color={colors.secondary} semibold>
            {festival.university}
          </Typography>
          <View style={styles.ratingContainer}>
            <Star size={12} color={colors.accent} fill={colors.accent} />
            <Typography
              variant="caption"
              color={colors.text}
              style={styles.rating}
            >
              {festival.rating.toFixed(1)}
            </Typography>
          </View>
        </View>

        <Typography variant="h4" semibold numberOfLines={1}>
          {festival.name}
        </Typography>

        <View style={styles.infoRow}>
          <View style={styles.info}>
            <Calendar size={14} color={colors.tabIconDefault} />
            <Typography
              variant="caption"
              color={colors.tabIconDefault}
              style={styles.infoText}
            >
              {new Date(festival.startDate).toLocaleDateString()} -{' '}
              {new Date(festival.endDate).toLocaleDateString()}
            </Typography>
          </View>

          <View style={styles.info}>
            <MapPin size={14} color={colors.tabIconDefault} />
            <Typography
              variant="caption"
              color={colors.tabIconDefault}
              style={styles.infoText}
              numberOfLines={1}
            >
              {festival.location.city}, {festival.location.province}
            </Typography>
          </View>
        </View>

        {festival.performers.length > 0 && (
          <Typography
            variant="caption"
            numberOfLines={1}
            color={colors.tabIconDefault}
          >
            Featuring: {festival.performers.slice(0, 3).join(', ')}
            {festival.performers.length > 3
              ? ` +${festival.performers.length - 3} more`
              : ''}
          </Typography>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 160,
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  content: {
    padding: 16,
  },
  universityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginLeft: 4,
  },
  infoRow: {
    marginTop: 8,
    marginBottom: 8,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    marginLeft: 6,
  },
  compactContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
    height: 64,
  },
  compactImage: {
    width: 64,
    height: 64,
  },
  compactContent: {
    flex: 1,
    padding: 8,
    justifyContent: 'center',
  },
  compactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
});
