import React, { useMemo, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import Colors from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { festivals } from '@/data/festivals';
import {
  ArrowLeft,
  SlidersHorizontal,
  Calendar,
  Star,
  MapPin,
} from 'lucide-react-native';
import { FestivalCard } from '@/components/ui/FestivalCard';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import { isToday, isThisWeek, isThisMonth, startOfDay } from 'date-fns';
import { Festival } from '@/types/festival';

type SortOption = 'date' | 'rating' | 'name';
type FilterOption =
  | 'all'
  | 'today'
  | 'thisWeek'
  | 'thisMonth'
  | 'seoul'
  | 'busan'
  | 'daejeon';

export default function FestivalsScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedFestivals = useMemo(() => {
    let filtered = [...festivals];

    // Apply time/location filter
    const today = startOfDay(new Date());
    switch (filterBy) {
      case 'today':
        filtered = filtered.filter((festival) =>
          isToday(new Date(festival.startDate))
        );
        break;
      case 'thisWeek':
        filtered = filtered.filter((festival) =>
          isThisWeek(new Date(festival.startDate))
        );
        break;
      case 'thisMonth':
        filtered = filtered.filter((festival) =>
          isThisMonth(new Date(festival.startDate))
        );
        break;
      case 'seoul':
        filtered = filtered.filter(
          (festival) => festival.location.province === 'Seoul'
        );
        break;
      case 'busan':
        filtered = filtered.filter(
          (festival) => festival.location.province === 'Gyeongsangnam-do'
        );
        break;
      case 'daejeon':
        filtered = filtered.filter(
          (festival) => festival.location.province === 'Chungcheongnam-do'
        );
        break;
    }

    // Apply sorting
    switch (sortBy) {
      case 'date':
        filtered.sort(
          (a, b) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        );
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [sortBy, filterBy]);

  const renderFilterButton = (
    option: FilterOption,
    label: string,
    icon: React.ReactNode
  ) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        filterBy === option && { backgroundColor: colors.primary },
      ]}
      onPress={() => setFilterBy(option)}
    >
      {icon}
      <Typography
        variant="bodySmall"
        color={filterBy === option ? '#FFFFFF' : colors.text}
      >
        {label}
      </Typography>
    </TouchableOpacity>
  );

  const renderSortButton = (
    option: SortOption,
    label: string,
    icon: React.ReactNode
  ) => (
    <TouchableOpacity
      style={[
        styles.sortButton,
        sortBy === option && { backgroundColor: colors.primary },
      ]}
      onPress={() => setSortBy(option)}
    >
      {icon}
      <Typography
        variant="bodySmall"
        color={sortBy === option ? '#FFFFFF' : colors.text}
      >
        {label}
      </Typography>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Typography variant="h2" bold>
          All Festivals
        </Typography>
        <TouchableOpacity
          style={[
            styles.filterToggle,
            { backgroundColor: showFilters ? colors.primary : colors.card },
          ]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal
            size={20}
            color={showFilters ? '#FFFFFF' : colors.text}
          />
        </TouchableOpacity>
      </View>

      {showFilters && (
        <View style={styles.filtersContainer}>
          <View style={styles.filterSection}>
            <Typography variant="bodySmall" color={colors.tabIconDefault}>
              Filter by:
            </Typography>
            <View style={styles.filterButtons}>
              {renderFilterButton('all', 'All', null)}
              {renderFilterButton('today', 'Today', <Calendar size={16} />)}
              {renderFilterButton(
                'thisWeek',
                'This Week',
                <Calendar size={16} />
              )}
              {renderFilterButton(
                'thisMonth',
                'This Month',
                <Calendar size={16} />
              )}
              {renderFilterButton('seoul', 'Seoul', <MapPin size={16} />)}
              {renderFilterButton('busan', 'Busan', <MapPin size={16} />)}
              {renderFilterButton('daejeon', 'Daejeon', <MapPin size={16} />)}
            </View>
          </View>

          <View style={styles.filterSection}>
            <Typography variant="bodySmall" color={colors.tabIconDefault}>
              Sort by:
            </Typography>
            <View style={styles.sortButtons}>
              {renderSortButton('date', 'Date', <Calendar size={16} />)}
              {renderSortButton('rating', 'Rating', <Star size={16} />)}
              {renderSortButton('name', 'Name', null)}
            </View>
          </View>
        </View>
      )}

      <FlatList
        data={filteredAndSortedFestivals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FestivalCard festival={item} />}
        contentContainerStyle={styles.content}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Typography
              variant="body"
              color={colors.tabIconDefault}
              align="center"
            >
              No festivals found
            </Typography>
          </View>
        }
      />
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
  backButton: {
    marginRight: 16,
  },
  filterToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  filtersContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  filterSection: {
    marginBottom: 16,
  },
  filterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E5E5E5',
    gap: 4,
  },
  sortButtons: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E5E5E5',
    gap: 4,
  },
  content: {
    padding: 16,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
});
