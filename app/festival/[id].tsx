import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Linking,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { festivals } from '@/data/festivals';
import {
  Heart,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Share2,
  MessageSquare,
  Star,
  Instagram,
  Utensils,
  Coffee,
  Camera,
  FerrisWheel,
} from 'lucide-react-native';
import { useState } from 'react';
import { useColorScheme } from '@/contexts/ColorSchemeContext';

const { width } = Dimensions.get('window');
const imageWidth = (width - 48) / 3;

export default function FestivalDetailScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme as 'light' | 'dark'];
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [activeTab, setActiveTab] = useState<
    'about' | 'food_attractions' | 'discussion'
  >('about');
  const [isFavorite, setIsFavorite] = useState(false);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const scrollX = new Animated.Value(0);

  const festival = festivals.find((f) => f.id === id);

  if (!festival) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <Typography variant="h2">Festival not found</Typography>
        <Button
          title="Go Back"
          onPress={() => router.back()}
          style={styles.backButton}
        />
      </SafeAreaView>
    );
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const addToCalendar = () => {
    const startDate = new Date(festival.startDate);
    const endDate = new Date(festival.endDate);

    // Format dates for calendar URL
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, '');
    };

    const calendarUrl = `data:text/calendar;charset=utf-8,BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${festival.name}
DESCRIPTION:${festival.university} Festival
LOCATION:${festival.location.name}, ${festival.location.address}, ${
      festival.location.city
    }
END:VEVENT
END:VCALENDAR`;

    Linking.openURL(calendarUrl);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <View>
            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <Calendar
                  size={20}
                  color={colors.tabIconDefault}
                  style={styles.infoIcon}
                />
                <Typography variant="body">
                  {new Date(festival.startDate).toLocaleDateString()} -{' '}
                  {new Date(festival.endDate).toLocaleDateString()}
                </Typography>
              </View>

              <View style={styles.infoRow}>
                <MapPin
                  size={20}
                  color={colors.tabIconDefault}
                  style={styles.infoIcon}
                />
                <Typography variant="body">
                  {festival.location.name}, {festival.location.address},{' '}
                  {festival.location.city}
                </Typography>
              </View>
            </View>

            {festival.schedule.map((day, index) => (
              <View key={index} style={styles.scheduleDay}>
                <Typography variant="h4" semibold style={styles.scheduleDate}>
                  {new Date(day.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })}
                </Typography>

                {day.events.map((event, eventIndex) => (
                  <View
                    key={eventIndex}
                    style={[
                      styles.scheduleEvent,
                      { backgroundColor: colors.card },
                    ]}
                  >
                    <View style={styles.scheduleTime}>
                      <Clock
                        size={16}
                        color={colors.primary}
                        style={styles.scheduleIcon}
                      />
                      <Typography variant="bodySmall" color={colors.primary}>
                        {event.time}
                      </Typography>
                    </View>

                    <View style={styles.scheduleDetails}>
                      <Typography variant="body" semibold>
                        {event.performer}
                      </Typography>
                      <Typography
                        variant="bodySmall"
                        color={colors.tabIconDefault}
                      >
                        {event.stage}
                      </Typography>
                    </View>
                  </View>
                ))}
              </View>
            ))}

            {/* Photo Gallery Section */}
            <View style={styles.sectionContainer}>
              <Typography variant="h3" semibold style={styles.sectionHeader}>
                Photo Gallery
              </Typography>
              <FlatList
                data={festival.gallery}
                keyExtractor={(item, index) => index.toString()}
                numColumns={3}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.galleryItem}>
                    <Image source={{ uri: item }} style={styles.galleryImage} />
                  </TouchableOpacity>
                )}
                columnWrapperStyle={styles.galleryRow}
                scrollEnabled={false}
              />
            </View>

            {/* Instagram Feed Section */}
            {festival.instagram && (
              <View style={styles.instagramSection}>
                <TouchableOpacity
                  style={[
                    styles.instagramCard,
                    { backgroundColor: colors.card },
                  ]}
                  onPress={() => {
                    if (festival.instagram) {
                      Linking.openURL(festival.instagram);
                    }
                  }}
                >
                  <Instagram
                    size={28}
                    color={colors.primary}
                    style={styles.instagramIcon}
                  />
                  <Typography variant="body" semibold color={colors.primary}>
                    View on Instagram
                  </Typography>
                </TouchableOpacity>
              </View>
            )}
          </View>
        );

      case 'food_attractions':
        return (
          <View>
            {/* Food Options Section */}
            <View style={styles.sectionContainer}>
              <Typography variant="h3" semibold style={styles.sectionHeader}>
                Food & Drinks
              </Typography>
              <View
                style={[styles.sectionCard, { backgroundColor: colors.card }]}
              >
                <View style={styles.infoRow}>
                  <Utensils
                    size={20}
                    color={colors.tabIconDefault}
                    style={styles.infoIcon}
                  />
                  <Typography variant="body">Food Trucks (10+)</Typography>
                </View>
                <View style={styles.infoRow}>
                  <Coffee
                    size={20}
                    color={colors.tabIconDefault}
                    style={styles.infoIcon}
                  />
                  <Typography variant="body">Beverage Stations</Typography>
                </View>
                <Typography variant="body" style={styles.sectionDescription}>
                  Various food options including Korean street food,
                  international cuisine, and refreshing beverages are available
                  throughout the festival grounds.
                </Typography>
              </View>
            </View>

            {/* Attractions Section */}
            <View style={styles.sectionContainer}>
              <Typography variant="h3" semibold style={styles.sectionHeader}>
                Attractions
              </Typography>
              <View
                style={[styles.sectionCard, { backgroundColor: colors.card }]}
              >
                <View style={styles.infoRow}>
                  <Camera
                    size={20}
                    color={colors.tabIconDefault}
                    style={styles.infoIcon}
                  />
                  <Typography variant="body">Photo Booths</Typography>
                </View>
                <View style={styles.infoRow}>
                  <FerrisWheel
                    size={20}
                    color={colors.tabIconDefault}
                    style={styles.infoIcon}
                  />
                  <Typography variant="body">Carnival Games & Rides</Typography>
                </View>
                <Typography variant="body" style={styles.sectionDescription}>
                  Enjoy various attractions including themed photo zones,
                  interactive installations, and activity booths throughout the
                  festival.
                </Typography>
              </View>
            </View>

            {/* Gallery Section */}
            <View style={styles.sectionContainer}>
              <Typography variant="h3" semibold style={styles.sectionHeader}>
                Photo Gallery
              </Typography>
              <FlatList
                data={festival.gallery}
                keyExtractor={(item, index) => index.toString()}
                numColumns={3}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.galleryItem}>
                    <Image source={{ uri: item }} style={styles.galleryImage} />
                  </TouchableOpacity>
                )}
                columnWrapperStyle={styles.galleryRow}
                scrollEnabled={false}
              />
            </View>
          </View>
        );

      case 'discussion':
        return (
          <View>
            <View style={styles.discussionHeader}>
              <Button
                title="Start Discussion"
                variant="outline"
                size="small"
                style={styles.postButton}
                onPress={() => {
                  // TODO: Implement post creation
                }}
              />
            </View>

            {festival.discussions && festival.discussions.length > 0 ? (
              festival.discussions.map((post: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.discussionItem,
                    { backgroundColor: colors.card },
                  ]}
                  onPress={() =>
                    router.push(`/festival/post/${id}?postId=${post.id}`)
                  }
                >
                  <View style={styles.discussionHeader}>
                    <Typography variant="body" semibold>
                      {post.user}
                    </Typography>
                    <Typography
                      variant="bodySmall"
                      color={colors.tabIconDefault}
                    >
                      {new Date(post.date).toLocaleDateString()}
                    </Typography>
                  </View>

                  <Typography variant="body" style={styles.postContent}>
                    {post.content}
                  </Typography>

                  <View style={styles.interactionBar}>
                    <View style={styles.interactionButton}>
                      <Heart
                        size={16}
                        color={post.isLiked ? colors.primary : colors.text}
                        fill={post.isLiked ? colors.primary : 'none'}
                      />
                      <Typography
                        variant="bodySmall"
                        color={post.isLiked ? colors.primary : colors.text}
                        style={styles.interactionText}
                      >
                        {post.likes}
                      </Typography>
                    </View>

                    <View style={styles.interactionButton}>
                      <MessageSquare size={16} color={colors.text} />
                      <Typography
                        variant="bodySmall"
                        color={colors.text}
                        style={styles.interactionText}
                      >
                        {post.comments.length}
                      </Typography>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View
                style={[
                  styles.discussionItem,
                  { backgroundColor: colors.card },
                ]}
              >
                <Typography variant="body" style={styles.postContent}>
                  Be the first to start a discussion! Ask if anyone wants to go
                  together.
                </Typography>
              </View>
            )}
          </View>
        );

      default:
        return null;
    }
  };

  const renderHeaderImage = ({
    item,
    index,
  }: {
    item: string;
    index: number;
  }) => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.7, 1, 0.7],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          styles.headerImageContainer,
          {
            transform: [{ scale }],
            opacity,
          },
        ]}
      >
        <Image source={{ uri: item }} style={styles.headerImage} />
        <View style={styles.headerOverlay} />
      </Animated.View>
    );
  };

  const renderPaginationDot = (index: number) => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];

    const dotWidth = scrollX.interpolate({
      inputRange,
      outputRange: [8, 16, 8],
      extrapolate: 'clamp',
    });

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.5, 1, 0.5],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        key={index}
        style={[
          styles.paginationDot,
          {
            width: dotWidth,
            backgroundColor: colors.primary,
            opacity,
          },
        ]}
      />
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Animated.FlatList
          data={[festival.image, ...festival.gallery]}
          renderItem={renderHeaderImage}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          scrollEventThrottle={16}
          onMomentumScrollEnd={(event) => {
            const newIndex = Math.round(
              event.nativeEvent.contentOffset.x /
                event.nativeEvent.layoutMeasurement.width
            );
            setActiveImageIndex(newIndex);
          }}
        />
        <View style={styles.paginationDots}>
          {[festival.image, ...festival.gallery].map((_, index) =>
            renderPaginationDot(index)
          )}
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleContainer}>
            <Typography variant="caption" color={colors.primary} semibold>
              {festival.university}
            </Typography>
            <Typography variant="h1" bold style={styles.title}>
              {festival.name}
            </Typography>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
              onPress={toggleFavorite}
            >
              <Heart
                size={20}
                color={isFavorite ? colors.primary : colors.text}
                fill={isFavorite ? colors.primary : 'none'}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
              onPress={addToCalendar}
            >
              <Calendar size={20} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
            >
              <Share2 size={20} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[
                styles.tab,
                activeTab === 'about' && { borderBottomColor: colors.primary },
              ]}
              onPress={() => setActiveTab('about')}
            >
              <Typography
                variant="body"
                semibold={activeTab === 'about'}
                color={activeTab === 'about' ? colors.primary : colors.text}
              >
                About
              </Typography>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tab,
                activeTab === 'food_attractions' && {
                  borderBottomColor: colors.primary,
                },
              ]}
              onPress={() => setActiveTab('food_attractions')}
            >
              <Typography
                variant="body"
                semibold={activeTab === 'food_attractions'}
                color={
                  activeTab === 'food_attractions'
                    ? colors.primary
                    : colors.text
                }
              >
                Amenities
              </Typography>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tab,
                activeTab === 'discussion' && {
                  borderBottomColor: colors.primary,
                },
              ]}
              onPress={() => setActiveTab('discussion')}
            >
              <Typography
                variant="body"
                semibold={activeTab === 'discussion'}
                color={
                  activeTab === 'discussion' ? colors.primary : colors.text
                }
              >
                Discussion
              </Typography>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.tabContent}>{renderTabContent()}</View>
      </View>

      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <View style={styles.footerLeft}>
          <Typography variant="h3" bold>
            ₩{festival.ticketInfo.price.toLocaleString()}
          </Typography>
          <Typography variant="bodySmall" color={colors.tabIconDefault}>
            per person
          </Typography>
        </View>
        <Button
          title={
            festival.ticketInfo.available ? 'Get Tickets' : 'Join Waitlist'
          }
          style={styles.ticketButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    marginTop: 16,
  },
  header: {
    height: 250,
    position: 'relative',
  },
  headerImageContainer: {
    width: Dimensions.get('window').width,
    height: 250,
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  tabsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabContent: {
    marginBottom: 80,
  },
  description: {
    marginBottom: 16,
    lineHeight: 24,
  },
  infoSection: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoIcon: {
    marginRight: 12,
  },
  mapPreview: {
    height: 160,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scheduleDay: {
    marginBottom: 16,
  },
  scheduleDate: {
    marginBottom: 8,
  },
  scheduleEvent: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  scheduleTime: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    width: 80,
  },
  scheduleIcon: {
    marginRight: 4,
  },
  scheduleDetails: {
    flex: 1,
  },
  galleryRow: {
    justifyContent: 'space-between',
  },
  galleryItem: {
    width: imageWidth,
    height: imageWidth,
    marginBottom: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  ratingOverview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  ratingScore: {
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  reviewButton: {
    minWidth: 120,
  },
  reviewItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewDate: {
    marginTop: 4,
    marginBottom: 8,
  },
  reviewComment: {
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  footerLeft: {
    flex: 1,
  },
  ticketButton: {
    minWidth: 120,
  },
  sectionContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  sectionCard: {
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionDescription: {
    marginTop: 12,
    lineHeight: 22,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  instagramSection: {
    marginTop: 24,
    marginBottom: 16,
  },
  instagramCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  instagramIcon: {
    marginRight: 12,
  },
  discussionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  postButton: {
    minWidth: 120,
  },
  discussionItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  postContent: {
    marginVertical: 12,
    lineHeight: 22,
  },
  interactionBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 12,
    marginTop: 8,
  },
  interactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  interactionText: {
    marginLeft: 4,
  },
  commentsSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  commentItem: {
    marginBottom: 8,
  },
  paginationDots: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationDot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
