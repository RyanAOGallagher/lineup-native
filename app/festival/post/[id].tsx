import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import Colors from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { festivals } from '@/data/festivals';
import { Heart, MessageSquare, Send, ArrowLeft } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';

export default function PostDetailScreen() {
  const colors = Colors.dark;
  const router = useRouter();
  const { id, postId } = useLocalSearchParams();
  const [comment, setComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const festival = festivals.find((f) => f.id === id);
  const post = festival?.discussions?.find((p) => p.id === postId);

  if (!festival || !post) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <Typography variant="h2">Post not found</Typography>
        <Button
          title="Go Back"
          onPress={() => router.back()}
          style={styles.backButton}
        />
      </SafeAreaView>
    );
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
    // TODO: Implement like functionality
  };

  const handleComment = () => {
    if (comment.trim()) {
      // TODO: Implement comment functionality
      setComment('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>
          <Typography variant="h3" semibold>
            Discussion
          </Typography>
        </View>

        <ScrollView style={styles.content}>
          <View style={[styles.postCard, { backgroundColor: colors.card }]}>
            <View style={styles.postHeader}>
              <Typography variant="body" semibold>
                {post.user}
              </Typography>
              <Typography variant="bodySmall" color={colors.tabIconDefault}>
                {new Date(post.date).toLocaleDateString()}
              </Typography>
            </View>

            <Typography variant="body" style={styles.postContent}>
              {post.content}
            </Typography>

            <View style={styles.interactionBar}>
              <TouchableOpacity
                style={styles.interactionButton}
                onPress={handleLike}
              >
                <Heart
                  size={20}
                  color={isLiked ? colors.primary : colors.text}
                  fill={isLiked ? colors.primary : 'none'}
                />
                <Typography
                  variant="body"
                  color={isLiked ? colors.primary : colors.text}
                  style={styles.interactionText}
                >
                  {post.likes + (isLiked ? 1 : 0)}
                </Typography>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.commentsSection}>
            <Typography variant="h4" semibold style={styles.commentsTitle}>
              Comments ({post.comments.length})
            </Typography>

            {post.comments.map((comment, index) => (
              <View
                key={index}
                style={[styles.commentItem, { backgroundColor: colors.card }]}
              >
                <Typography variant="bodySmall" semibold>
                  {comment.user}
                </Typography>
                <Typography variant="bodySmall">{comment.content}</Typography>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={[styles.commentInput, { backgroundColor: colors.card }]}>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Write a comment..."
            placeholderTextColor={colors.tabIconDefault}
            value={comment}
            onChangeText={setComment}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleComment}>
            <Send size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  postCard: {
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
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
  },
  interactionText: {
    marginLeft: 8,
  },
  commentsSection: {
    padding: 16,
  },
  commentsTitle: {
    marginBottom: 16,
  },
  commentItem: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  commentInput: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  input: {
    flex: 1,
    marginRight: 12,
    padding: 8,
    maxHeight: 100,
  },
  sendButton: {
    padding: 8,
  },
});
