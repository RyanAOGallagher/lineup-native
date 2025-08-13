import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Keyboard,
  ImageBackground,
  Animated,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  School,
  Mic,
  MapPin,
  User,
  MessageSquare,
  Heart,
  Calendar,
} from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { festivals } from '@/data/festivals';
import { FestivalCard } from '@/components/ui/FestivalCard';
import { Input } from '@/components/ui/Input';
import { KoreaMap } from '@/components/ui/KoreaMap';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import {
  addMonths,
  format,
  eachDayOfInterval,
  startOfMonth,
  endOfMonth,
  isSameDay,
  isWithinInterval,
} from 'date-fns';
import { Festival } from '@/types/festival';
import { Switcher } from '@/components/ui/Switcher';

const windowWidth = Dimensions.get('window').width;
const dayWidth = (windowWidth - 48) / 7;

// Map province IDs from the map to festival province names
const provinceMap: { [key: string]: string } = {
  seoul: 'Seoul',
  gyeonggi: 'Gyeonggi',
  gangwon: 'Gangwon',
  chungbuk: 'Chungcheongbuk-do',
  chungnam: 'Chungcheongnam-do',
  gyeongbuk: 'Gyeongsangbuk-do',
  gyeongnam: 'Gyeongsangnam-do',
  jeonbuk: 'Jeollabuk-do',
  jeonnam: 'Jeollanam-do',
  jeju: 'Jeju',
  daejeon: 'Daejeon',
};

interface SearchableItem {
  id: string;
  name: string;
  type: 'university' | 'artist' | 'location' | 'festival';
  icon: React.ReactNode;
}

export default function HomeScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const carouselRef = useRef<ScrollView>(null);
  const mainScrollRef = useRef<FlatList>(null);
  const calendarRef = useRef<View>(null);
  const festivalsRef = useRef<View>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [hasShownFestivals, setHasShownFestivals] = useState(false);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showFestivals, setShowFestivals] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredFestivals, setFilteredFestivals] = useState<Festival[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [allSearchableItems, setAllSearchableItems] = useState<
    SearchableItem[]
  >([]);
  const [filteredDropdownItems, setFilteredDropdownItems] = useState<
    SearchableItem[]
  >([]);

  // Pulsating glow animation
  const glowAnim = useRef(new Animated.Value(0)).current;

  const [festivalType, setFestivalType] = useState<
    'University' | 'Cultural' | 'All'
  >('University');

  useEffect(() => {
    const universities = new Set<string>();
    const artists = new Set<string>();
    const locations = new Set<string>();

    festivals.forEach((festival) => {
      universities.add(festival.university);
      locations.add(festival.location.city);
      festival.performers.forEach((performer) => artists.add(performer));
    });

    const items: SearchableItem[] = [];
    let itemId = 0;

    // Add festivals
    festivals.forEach((festival) => {
      items.push({
        id: `fest-${festival.id}`,
        name: festival.name,
        type: 'festival',
        icon: (<Calendar size={18} color={colors.text} />) as React.ReactNode,
      });
    });

    universities.forEach((name) =>
      items.push({
        id: `uni-${itemId++}`,
        name,
        type: 'university',
        icon: (<School size={18} color={colors.text} />) as React.ReactNode,
      })
    );
    artists.forEach((name) =>
      items.push({
        id: `art-${itemId++}`,
        name,
        type: 'artist',
        icon: (<Mic size={18} color={colors.text} />) as React.ReactNode,
      })
    );
    locations.forEach((name) =>
      items.push({
        id: `loc-${itemId++}`,
        name,
        type: 'location',
        icon: (<MapPin size={18} color={colors.text} />) as React.ReactNode,
      })
    );

    items.sort((a, b) => a.name.localeCompare(b.name));

    setAllSearchableItems(items);
    setFilteredDropdownItems(items);
  }, [colors.text]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [glowAnim]);

  // Interpolated animated style for the glow
  const animatedGlowStyle = Platform.select({
    ios: {
      shadowColor: '#A259FF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.9],
      }),
      shadowRadius: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [6, 16],
      }),
    },
    android: {
      // Elevation can't be animated, so just use a mid value
      elevation: 10,
    },
    web: {}, // handled inline below
  });

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      setIsDropdownVisible(true);
      const filtered = allSearchableItems.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredDropdownItems(filtered);
    } else {
      setIsDropdownVisible(false);
      setFilteredDropdownItems(allSearchableItems);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
    setIsDropdownVisible(false);
  };

  const handleDropdownItemPress = (item: SearchableItem) => {
    setSearchQuery(item.name);
    setIsDropdownVisible(false);
    Keyboard.dismiss();

    if (item.type === 'festival') {
      const festivalId = item.id.replace('fest-', '');
      router.push(`/festival/${festivalId}`);
    } else {
      setIsSearching(true);
    }
  };

  const handleKeyPress = (e: any) => {
    if (e.nativeEvent.key === 'Enter' && filteredDropdownItems.length > 0) {
      const firstItem = filteredDropdownItems[0];
      handleDropdownItemPress(firstItem);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = festivals.filter((festival) => {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          festival.name.toLowerCase().includes(query) ||
          festival.university.toLowerCase().includes(query) ||
          festival.location.city.toLowerCase().includes(query) ||
          festival.performers.some((performer) =>
            performer.toLowerCase().includes(query)
          );

        const matchesType =
          festivalType === 'University'
            ? !festival.university.toLowerCase().includes('city')
            : festival.university.toLowerCase().includes('city');

        return matchesSearch && matchesType;
      });
      setFilteredFestivals(filtered);
    } else {
      const filtered = festivals.filter((festival) =>
        festivalType === 'University'
          ? !festival.university.toLowerCase().includes('city')
          : festival.university.toLowerCase().includes('city')
      );
      setFilteredFestivals(filtered);
    }
  }, [searchQuery, festivalType]);

  const popularFestivals = [...festivals]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const festivalOfTheDay = useMemo(() => {
    return festivals.sort((a, b) => b.rating - a.rating)[0];
  }, []);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    return eachDayOfInterval({ start: monthStart, end: monthEnd });
  }, [currentMonth]);

  const prevMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, -1));
  };

  const nextMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  };

  const selectDay = (day: Date) => {
    setSelectedDay(day);
    const hasFest = hasFestival(day);
    if (hasFest) {
      setShowFestivals(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        if (!hasShownFestivals) {
          setTimeout(() => {
            if (mainScrollRef.current) {
              mainScrollRef.current.scrollToOffset({
                offset: 1200,
                animated: true,
              });
            }
          }, 100);
          setHasShownFestivals(true);
        }
      });
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setShowFestivals(false);
      });
    }
  };

  const hasFestival = (day: Date) => {
    return festivals.some((festival) => {
      const startDate = new Date(festival.startDate);
      const endDate = new Date(festival.endDate);

      // Set the time to midnight for proper date comparison
      const dayStart = new Date(day.setHours(0, 0, 0, 0));
      const festivalStart = new Date(startDate.setHours(0, 0, 0, 0));
      const festivalEnd = new Date(endDate.setHours(0, 0, 0, 0));

      const isWithinDateRange =
        dayStart >= festivalStart && dayStart <= festivalEnd;

      if (!selectedRegion) {
        return isWithinDateRange;
      }

      // Map the selected region ID to the corresponding province name
      const mappedProvince = provinceMap[selectedRegion];
      return isWithinDateRange && festival.location.province === mappedProvince;
    });
  };

  const hasFestivalsInCurrentMonth = useMemo(() => {
    if (!selectedRegion) return true;
    const mappedProvince = provinceMap[selectedRegion];
    return calendarDays.some((day) => {
      return festivals.some((festival) => {
        const startDate = new Date(festival.startDate);
        const endDate = new Date(festival.endDate);
        const dayStart = new Date(day.setHours(0, 0, 0, 0));
        const festivalStart = new Date(startDate.setHours(0, 0, 0, 0));
        const festivalEnd = new Date(endDate.setHours(0, 0, 0, 0));

        return (
          dayStart >= festivalStart &&
          dayStart <= festivalEnd &&
          festival.location.province === mappedProvince
        );
      });
    });
  }, [selectedRegion, calendarDays]);

  const festivalsForSelectedDay = useMemo(() => {
    return festivals.filter((festival) => {
      const startDate = new Date(festival.startDate);
      const endDate = new Date(festival.endDate);
      const dayStart = new Date(selectedDay.setHours(0, 0, 0, 0));
      const festivalStart = new Date(startDate.setHours(0, 0, 0, 0));
      const festivalEnd = new Date(endDate.setHours(0, 0, 0, 0));

      const isWithinDateRange =
        dayStart >= festivalStart && dayStart <= festivalEnd;

      if (!selectedRegion) {
        return isWithinDateRange;
      }

      const mappedProvince = provinceMap[selectedRegion];
      return isWithinDateRange && festival.location.province === mappedProvince;
    });
  }, [selectedDay, selectedRegion]);

  useEffect(() => {
    const autoScroll = setInterval(() => {
      if (carouselRef.current) {
        const nextIndex = (currentCarouselIndex + 1) % popularFestivals.length;
        setCurrentCarouselIndex(nextIndex);
        carouselRef.current.scrollTo({
          x: nextIndex * (windowWidth - 64 + 16), // card width + margin
          animated: true,
        });
      }
    }, 3000); // Scroll every 3 seconds

    return () => clearInterval(autoScroll);
  }, [currentCarouselIndex, popularFestivals.length]);

  const handleRegionSelect = (region: string | null) => {
    setSelectedRegion(region);
    if (region) {
      setShowCalendar(true);
      setTimeout(() => {
        if (mainScrollRef.current) {
          mainScrollRef.current.scrollToOffset({
            offset: 725,
            animated: true,
          });
        }
      }, 50);
    }
  };

  const trendingDiscussions = useMemo(() => {
    const allDiscussions = festivals
      .flatMap((festival) =>
        (festival.discussions || []).map((discussion) => ({
          ...discussion,
          festivalName: festival.name,
          festivalId: festival.id,
        }))
      )
      .sort(
        (a, b) => b.likes + b.comments.length - (a.likes + a.comments.length)
      )
      .slice(0, 3);

    return allDiscussions;
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
    },
    headerContainer: {
      alignItems: 'center',
      marginVertical: 16,
    },
    logoContainer: {
      alignItems: 'center',
      gap: 12,
    },
    switcherContainer: {
      marginTop: 4,
    },
    fab: {
      position: 'absolute',
      bottom: 24,
      right: 24,
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
    },
    searchInput: {
      outlineWidth: 0,
      outlineColor: 'transparent',
    },
    section: {
      marginBottom: 0,
    },
    sectionTitle: {
      marginBottom: 16,
    },
    mapPreview: {
      height: 800,
      borderRadius: 16,
      overflow: 'hidden',
    },
    mapImage: {
      width: '100%',
      height: '100%',
    },
    mapOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    mapOverlayTitle: {
      position: 'absolute',
      top: 16,
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    calendarHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    navButton: {
      padding: 2,
    },
    weekdays: {
      flexDirection: 'row',
      marginBottom: 2,
    },
    weekday: {
      width: dayWidth,
      alignItems: 'center',
      paddingVertical: 2,
    },
    monthDaysContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: windowWidth - 48,
      alignSelf: 'center',
    },
    dayCell: {
      width: dayWidth,
      height: 28,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 2,
    },
    selectedDay: {
      borderRadius: 14,
    },
    festivalIndicator: {
      width: 3,
      height: 3,
      borderRadius: 1.5,
      marginTop: 1,
    },
    searchSectionContainer: {
      marginBottom: 12,
      zIndex: 1,
    },
    searchResultsContainer: {
      flex: 1,
    },
    emptyState: {
      marginTop: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    resultsCount: {
      marginBottom: 12,
      paddingHorizontal: 16,
    },
    dropdownContainer: {
      position: 'absolute',
      top: 60,
      left: 0,
      right: 0,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 8,
      maxHeight: 250,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    dropdownItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: Colors.dark.border,
    },
    dropdownItemIcon: {
      marginRight: 10,
    },
    dropdownItemText: {
      flex: 1,
    },
    dropdownEmpty: {
      padding: 16,
      alignItems: 'center',
    },
    festivalCarousel: {
      paddingRight: 16,
    },
    carouselItem: {
      width: windowWidth - 64,
      marginRight: 16,
    },
    festivalOfDaySection: {
      marginBottom: 32,
    },
    festivalOfDayImage: {
      height: 200,
      borderRadius: 16,
      overflow: 'hidden',
    },
    festivalOfDayImageStyle: {
      borderRadius: 16,
    },
    festivalOfDayOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      borderRadius: 16,
      justifyContent: 'flex-end',
    },
    festivalOfDayDetails: {
      flexDirection: 'row',
      marginTop: 8,
      flexWrap: 'wrap',
    },
    festivalOfDayDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 12,
      marginTop: 4,
    },
    festivalOfDayUniversity: {
      marginTop: 4,
    },
    discussionCard: {
      padding: 16,
      borderRadius: 8,
      marginBottom: 12,
    },
    discussionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    discussionUser: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    discussionContent: {
      marginBottom: 12,
      lineHeight: 20,
    },
    discussionFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: '#E5E5E5',
      paddingTop: 12,
    },
    discussionInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    interactionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    interactionText: {
      marginLeft: 4,
    },
    festivalName: {
      marginLeft: 8,
    },
    featuredPhotosSection: {
      marginTop: 24,
      marginBottom: 24,
    },
    featuredPhotosScroll: {
      marginTop: 12,
    },
    featuredPhotoContainer: {
      width: 280,
      height: 180,
      marginRight: 12,
      borderRadius: 12,
      overflow: 'hidden',
    },
    featuredPhoto: {
      width: '100%',
      height: '100%',
    },
    featuredPhotoImage: {
      borderRadius: 12,
    },
    featuredPhotoOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: 12,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    trendingSection: {
      marginTop: 24,
      marginBottom: 24,
    },
    trendingScroll: {
      marginTop: 12,
    },
    trendingCard: {
      width: 200,
      marginRight: 12,
      borderRadius: 12,
      overflow: 'hidden',
      backgroundColor: colors.card,
    },
    trendingImage: {
      width: '100%',
      height: 120,
    },
    trendingContent: {
      padding: 12,
    },
    trendingInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    calendarSection: {
      marginTop: 16,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: Colors.dark.border,
    },
    festivalsList: {
      marginTop: 24,
      gap: 16,
    },
    festivalsTitle: {
      marginBottom: 16,
    },
    noFestivalsMessage: {
      paddingVertical: 16,
      paddingHorizontal: 24,
      marginBottom: 8,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    seeAllButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    seeAllText: {
      marginRight: 4,
    },
    upcomingList: {
      // Add appropriate styles for the upcoming list
    },
    popularArtistsSection: {
      marginTop: 12,
      marginBottom: 6,
    },
    popularArtistsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    artistContainer: {
      alignItems: 'center',
      width: '23%', // Slightly less than 25% to account for spacing
      marginBottom: 16,
    },
    artistImage: {
      width: 64,
      height: 64,
      borderRadius: 32,
      marginBottom: 0,
    },
    artistImageBorder: {
      borderWidth: 2,
      borderColor: '#A259FF',
      borderRadius: 32,
      marginBottom: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    artistImageGlow: {
      ...Platform.select({
        ios: {
          shadowColor: '#A259FF',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.7,
          shadowRadius: 11,
        },
        android: {
          elevation: 10,
        },
        web: {
          boxShadow: '0 0 14px 4px #A259FF',
        },
      }),
    },
    artistName: {
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {isSearching ? (
        <FlatList
          data={filteredFestivals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <FestivalCard festival={item} />}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Typography
                variant="body"
                color={colors.tabIconDefault}
                align="center"
              >
                No festivals found for "{searchQuery}"
              </Typography>
            </View>
          }
          ListHeaderComponent={
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 16,
                }}
              >
                <TouchableOpacity onPress={clearSearch} style={{ padding: 4 }}>
                  <ChevronLeft size={24} color={colors.text} />
                </TouchableOpacity>
              </View>
              {filteredFestivals.length > 0 && (
                <Typography
                  variant="bodySmall"
                  color={colors.tabIconDefault}
                  style={styles.resultsCount}
                >
                  {filteredFestivals.length} results found
                </Typography>
              )}
            </View>
          }
          style={styles.searchResultsContainer}
        />
      ) : (
        <>
          <FlatList
            ref={mainScrollRef}
            data={[1]} // Single item to render the entire content
            renderItem={() => (
              <>
                <View style={styles.headerContainer}>
                  <View style={styles.logoContainer}>
                    <View style={{ flexDirection: 'row' }}>
                      <Typography variant="logo" color={colors.primary}>
                        Line
                      </Typography>
                      <Typography variant="logo" color={colors.text}>
                        Up
                      </Typography>
                    </View>
                    <View style={styles.switcherContainer}>
                      <Switcher
                        selectedOption={festivalType}
                        onOptionChange={(option) => setFestivalType(option)}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.searchSectionContainer}>
                  <Input
                    leftIcon={
                      <Search size={20} color={colors.tabIconDefault} />
                    }
                    rightIcon={
                      searchQuery.length > 0 ? (
                        <TouchableOpacity onPress={clearSearch}>
                          <X size={20} color={colors.tabIconDefault} />
                        </TouchableOpacity>
                      ) : undefined
                    }
                    placeholder="Search..."
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={handleSearchChange}
                    onKeyPress={handleKeyPress}
                  />

                  {isDropdownVisible && (
                    <View style={styles.dropdownContainer}>
                      <FlatList
                        data={filteredDropdownItems}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleDropdownItemPress(item)}
                          >
                            <View style={styles.dropdownItemIcon}>
                              {item.icon}
                            </View>
                            <Typography
                              variant="body"
                              color={colors.text}
                              style={styles.dropdownItemText}
                            >
                              {item.name}
                            </Typography>
                          </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                          <View style={styles.dropdownEmpty}>
                            <Typography color={colors.tabIconDefault}>
                              No matches found
                            </Typography>
                          </View>
                        }
                        keyboardShouldPersistTaps="handled"
                        nestedScrollEnabled
                      />
                    </View>
                  )}
                </View>

                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Typography
                      variant="h3"
                      semibold
                      style={styles.sectionTitle}
                      color={colors.text}
                    >
                      Upcoming
                    </Typography>
                    <TouchableOpacity
                      style={styles.seeAllButton}
                      onPress={() => router.push('/festivals')}
                    >
                      <Typography
                        variant="bodySmall"
                        color={colors.primary}
                        style={styles.seeAllText}
                      >
                        See All
                      </Typography>
                      <ChevronRight size={16} color={colors.primary} />
                    </TouchableOpacity>
                  </View>

                  <ScrollView
                    ref={carouselRef}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.festivalCarousel}
                    onMomentumScrollEnd={(event) => {
                      const newIndex = Math.round(
                        event.nativeEvent.contentOffset.x /
                          (windowWidth - 64 + 16)
                      );
                      setCurrentCarouselIndex(newIndex);
                    }}
                  >
                    {popularFestivals.map((festival) => (
                      <View style={styles.carouselItem} key={festival.id}>
                        <FestivalCard festival={festival} />
                      </View>
                    ))}
                  </ScrollView>
                </View>

                {/* Popular Artists Section */}
                <View style={styles.popularArtistsSection}>
                  <Typography variant="h3" semibold style={styles.sectionTitle}>
                    Popular Artists
                  </Typography>
                  <View style={styles.popularArtistsGrid}>
                    {[
                      {
                        name: 'BTS',
                        image:
                          'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
                      },
                      {
                        name: 'IU',
                        image:
                          'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
                      },
                      {
                        name: 'TWICE',
                        image:
                          'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
                      },
                      {
                        name: 'Red Velvet',
                        image:
                          'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
                      },
                      {
                        name: 'NewJeans',
                        image:
                          'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
                      },
                      {
                        name: 'Seventeen',
                        image:
                          'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
                      },
                      {
                        name: 'Mamamoo',
                        image:
                          'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
                      },
                      {
                        name: 'Zico',
                        image:
                          'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg',
                      },
                    ].map((artist, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.artistContainer}
                        onPress={() => {
                          setSearchQuery(artist.name);
                          setIsSearching(true);
                        }}
                      >
                        {Platform.OS === 'web' ? (
                          <Animated.View
                            style={{
                              ...styles.artistImageBorder,
                              boxShadow: glowAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [
                                  '0 0 6px 2px #A259FF',
                                  '0 0 22px 8px #A259FF',
                                ],
                              }),
                            }}
                          >
                            <Image
                              source={{ uri: artist.image }}
                              style={styles.artistImage}
                            />
                          </Animated.View>
                        ) : (
                          <Animated.View
                            style={[
                              styles.artistImageBorder,
                              animatedGlowStyle,
                            ]}
                          >
                            <Image
                              source={{ uri: artist.image }}
                              style={styles.artistImage}
                            />
                          </Animated.View>
                        )}
                        <Typography
                          variant="caption"
                          numberOfLines={1}
                          style={styles.artistName}
                        >
                          {artist.name}
                        </Typography>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View
                  style={[
                    styles.section,
                    {
                      backgroundColor: colors.card,
                      padding: 16,
                      borderRadius: 16,
                    },
                  ]}
                >
                  <Typography
                    variant="h3"
                    semibold
                    style={styles.sectionTitle}
                    color={colors.text}
                  >
                    Explore
                  </Typography>

                  <KoreaMap onProvinceSelect={handleRegionSelect} />

                  {showCalendar && (
                    <View ref={calendarRef} style={styles.calendarSection}>
                      <View
                        style={[styles.calendarHeader, { alignSelf: 'center' }]}
                      >
                        <TouchableOpacity
                          onPress={prevMonth}
                          style={styles.navButton}
                        >
                          <ChevronLeft size={24} color={colors.text} />
                        </TouchableOpacity>
                        <Typography variant="h3" semibold color={colors.text}>
                          {format(currentMonth, 'MMMM yyyy')}
                        </Typography>
                        <TouchableOpacity
                          onPress={nextMonth}
                          style={styles.navButton}
                        >
                          <ChevronRight size={24} color={colors.text} />
                        </TouchableOpacity>
                      </View>

                      {!hasFestivalsInCurrentMonth && (
                        <View style={styles.noFestivalsMessage}>
                          <Typography
                            variant="body"
                            color={colors.tabIconDefault}
                            align="center"
                          >
                            No festivals in {provinceMap[selectedRegion!]} for{' '}
                            {format(currentMonth, 'MMMM yyyy')}
                          </Typography>
                        </View>
                      )}

                      <View style={[styles.weekdays, { alignSelf: 'center' }]}>
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
                          (day, index) => (
                            <View key={index} style={styles.weekday}>
                              <Typography
                                variant="bodySmall"
                                color={
                                  index === 0
                                    ? colors.error
                                    : colors.tabIconDefault
                                }
                                align="center"
                              >
                                {day}
                              </Typography>
                            </View>
                          )
                        )}
                      </View>

                      <View
                        style={[
                          styles.monthDaysContainer,
                          { alignSelf: 'center' },
                        ]}
                      >
                        {calendarDays.map((day, index) => {
                          const isToday = isSameDay(day, new Date());
                          const isSelected = isSameDay(day, selectedDay);
                          const hasFest = hasFestival(day);

                          return (
                            <TouchableOpacity
                              key={index}
                              style={[
                                styles.dayCell,
                                isSelected && [
                                  styles.selectedDay,
                                  { backgroundColor: colors.primary },
                                ],
                              ]}
                              onPress={() => selectDay(day)}
                            >
                              <Typography
                                variant="body"
                                align="center"
                                semibold={isToday}
                                color={
                                  isSelected
                                    ? '#FFFFFF'
                                    : isToday
                                    ? colors.primary
                                    : colors.text
                                }
                              >
                                {format(day, 'd')}
                              </Typography>
                              {hasFest && (
                                <View
                                  style={[
                                    styles.festivalIndicator,
                                    {
                                      backgroundColor: isSelected
                                        ? '#FFFFFF'
                                        : colors.accent,
                                    },
                                  ]}
                                />
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>

                      {showFestivals && (
                        <Animated.View
                          ref={festivalsRef}
                          style={[
                            styles.festivalsList,
                            {
                              opacity: fadeAnim,
                            },
                          ]}
                        >
                          <Typography
                            variant="h3"
                            semibold
                            style={styles.festivalsTitle}
                            color={colors.text}
                          >
                            Festivals on {format(selectedDay, 'MMMM d, yyyy')}
                          </Typography>
                          {festivalsForSelectedDay.map((festival) => (
                            <FestivalCard
                              key={festival.id}
                              festival={festival}
                            />
                          ))}
                        </Animated.View>
                      )}
                    </View>
                  )}

                  <View style={styles.mapOverlayTitle}></View>
                </View>

                <View style={styles.festivalOfDaySection}>
                  <Typography
                    variant="h3"
                    semibold
                    style={styles.sectionTitle}
                    color={colors.text}
                  >
                    Featured Festival
                  </Typography>
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: '/festival/[id]',
                        params: { id: festivalOfTheDay.id },
                      })
                    }
                  >
                    <ImageBackground
                      source={{ uri: festivalOfTheDay.image }}
                      style={styles.festivalOfDayImage}
                      imageStyle={styles.festivalOfDayImageStyle}
                    >
                      <View style={styles.festivalOfDayOverlay}>
                        <Typography variant="h2" bold color="#FFFFFF">
                          {festivalOfTheDay.name}
                        </Typography>
                        <View style={styles.festivalOfDayDetails}>
                          <View style={styles.festivalOfDayDetail}>
                            <MapPin size={16} color="#FFFFFF" />
                            <Typography
                              variant="bodySmall"
                              color="#FFFFFF"
                              style={{ marginLeft: 4 }}
                            >
                              {festivalOfTheDay.location.city}
                            </Typography>
                          </View>
                          <View style={styles.festivalOfDayDetail}>
                            <Typography
                              variant="bodySmall"
                              color="#FFFFFF"
                              style={{ marginLeft: 4 }}
                            >
                              {format(
                                new Date(festivalOfTheDay.startDate),
                                'MMM d'
                              )}{' '}
                              -{' '}
                              {format(
                                new Date(festivalOfTheDay.endDate),
                                'MMM d, yyyy'
                              )}
                            </Typography>
                          </View>
                        </View>
                      </View>
                    </ImageBackground>
                  </TouchableOpacity>
                </View>

                {/* Featured Photos Section */}
                <View style={styles.featuredPhotosSection}>
                  <Typography variant="h3" semibold style={styles.sectionTitle}>
                    Featured Photos
                  </Typography>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.featuredPhotosScroll}
                  >
                    {festivals.slice(0, 5).map((festival) => (
                      <TouchableOpacity
                        key={festival.id}
                        style={styles.featuredPhotoContainer}
                        onPress={() => router.push(`/festival/${festival.id}`)}
                      >
                        <ImageBackground
                          source={{ uri: festival.image }}
                          style={styles.featuredPhoto}
                          imageStyle={styles.featuredPhotoImage}
                        >
                          <View style={styles.featuredPhotoOverlay}>
                            <Typography
                              variant="bodySmall"
                              color="#FFFFFF"
                              semibold
                            >
                              {festival.name}
                            </Typography>
                          </View>
                        </ImageBackground>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                {/* Trending Now Section */}
                <View style={styles.trendingSection}>
                  <Typography variant="h3" semibold style={styles.sectionTitle}>
                    Trending Now
                  </Typography>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.trendingScroll}
                  >
                    {festivals
                      .sort((a, b) => b.rating - a.rating)
                      .slice(0, 5)
                      .map((festival) => (
                        <TouchableOpacity
                          key={festival.id}
                          style={styles.trendingCard}
                          onPress={() =>
                            router.push(`/festival/${festival.id}`)
                          }
                        >
                          <Image
                            source={{ uri: festival.image }}
                            style={styles.trendingImage}
                          />
                          <View style={styles.trendingContent}>
                            <Typography
                              variant="bodySmall"
                              semibold
                              numberOfLines={1}
                            >
                              {festival.name}
                            </Typography>
                            <View style={styles.trendingInfo}>
                              <Calendar
                                size={12}
                                color={colors.tabIconDefault}
                              />
                              <Typography
                                variant="caption"
                                color={colors.tabIconDefault}
                              >
                                {new Date(
                                  festival.startDate
                                ).toLocaleDateString()}
                              </Typography>
                            </View>
                          </View>
                        </TouchableOpacity>
                      ))}
                  </ScrollView>
                </View>

                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Typography
                      variant="h3"
                      semibold
                      style={styles.sectionTitle}
                      color={colors.text}
                    >
                      Trending Discussions
                    </Typography>
                    <TouchableOpacity
                      style={styles.seeAllButton}
                      onPress={() =>
                        router.push({
                          pathname: '/discussion',
                          params: {},
                        })
                      }
                    >
                      <Typography
                        variant="bodySmall"
                        color={colors.primary}
                        style={styles.seeAllText}
                      >
                        See All
                      </Typography>
                      <ChevronRight size={16} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                  {trendingDiscussions.map((discussion) => (
                    <TouchableOpacity
                      key={discussion.id}
                      style={[
                        styles.discussionCard,
                        { backgroundColor: colors.card },
                      ]}
                      onPress={() =>
                        router.push(
                          `/festival/post/${discussion.festivalId}?postId=${discussion.id}`
                        )
                      }
                    >
                      <View style={styles.discussionHeader}>
                        <View style={styles.discussionUser}>
                          <User size={16} color={colors.text} />
                          <Typography variant="bodySmall" semibold>
                            {discussion.user}
                          </Typography>
                        </View>
                        <Typography
                          variant="caption"
                          color={colors.tabIconDefault}
                        >
                          {new Date(discussion.date).toLocaleDateString()}
                        </Typography>
                      </View>

                      <Typography
                        variant="body"
                        style={styles.discussionContent}
                      >
                        {discussion.content}
                      </Typography>

                      <View style={styles.discussionFooter}>
                        <View style={styles.discussionInfo}>
                          <View style={styles.interactionButton}>
                            <Heart
                              size={14}
                              color={
                                discussion.isLiked
                                  ? colors.primary
                                  : colors.text
                              }
                              fill={
                                discussion.isLiked ? colors.primary : 'none'
                              }
                            />
                            <Typography
                              variant="caption"
                              color={
                                discussion.isLiked
                                  ? colors.primary
                                  : colors.text
                              }
                              style={styles.interactionText}
                            >
                              {discussion.likes}
                            </Typography>
                          </View>

                          <View style={styles.interactionButton}>
                            <MessageSquare size={14} color={colors.text} />
                            <Typography
                              variant="caption"
                              color={colors.text}
                              style={styles.interactionText}
                            >
                              {discussion.comments.length}
                            </Typography>
                          </View>
                        </View>

                        <Typography
                          variant="caption"
                          color={colors.primary}
                          style={styles.festivalName}
                        >
                          {discussion.festivalName}
                        </Typography>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
            showsVerticalScrollIndicator={false}
          />
          <TouchableOpacity
            style={[styles.fab, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/profile')}
          >
            <User size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}
