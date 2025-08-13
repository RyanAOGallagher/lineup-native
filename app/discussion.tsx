import React, { useMemo } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import { MessageSquare, Heart, User, ChevronLeft } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'expo-router';
import { festivals } from '@/data/festivals';

export default function DiscussionScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];
  const router = useRouter();

  const allDiscussions = useMemo(() => {
    return festivals
      .flatMap((festival) =>
        (festival.discussions || []).map((discussion) => ({
          ...discussion,
          festivalName: festival.name,
          festivalId: festival.id,
        }))
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginRight: 8 }}
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <MessageSquare size={24} color={colors.text} />
        <Typography variant="h2" bold style={styles.title}>
          Discussion
        </Typography>
      </View>

      <ScrollView style={styles.content}>
        {allDiscussions.length > 0 ? (
          allDiscussions.map((discussion) => (
            <TouchableOpacity
              key={discussion.id}
              style={[styles.discussionCard, { backgroundColor: colors.card }]}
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
                <Typography variant="caption" color={colors.tabIconDefault}>
                  {new Date(discussion.date).toLocaleDateString()}
                </Typography>
              </View>

              <Typography variant="body" style={styles.discussionContent}>
                {discussion.content}
              </Typography>

              <View style={styles.discussionFooter}>
                <View style={styles.discussionInfo}>
                  <View style={styles.interactionButton}>
                    <Heart
                      size={14}
                      color={discussion.isLiked ? colors.primary : colors.text}
                      fill={discussion.isLiked ? colors.primary : 'none'}
                    />
                    <Typography
                      variant="caption"
                      color={discussion.isLiked ? colors.primary : colors.text}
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
          ))
        ) : (
          <View style={styles.emptyState}>
            <Typography
              variant="body"
              color={colors.tabIconDefault}
              style={styles.emptyStateText}
            >
              Join the conversation about festivals!
            </Typography>
            <Button
              title="Start a Discussion"
              onPress={() => router.push('/discussions')}
              style={styles.startButton}
            />
          </View>
        )}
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
    marginBottom: 16,
    textAlign: 'center',
  },
  startButton: {
    minWidth: 200,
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
});
