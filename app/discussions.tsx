import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '@/components/ui/Typography';
import { useColorScheme } from '@/contexts/ColorSchemeContext';
import Colors from '@/constants/Colors';
import { Send, User } from 'lucide-react-native';

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
  isCurrentUser: boolean;
}

// Sample discussion data
const initialMessages: Message[] = [
  {
    id: '1',
    text: 'Has anyone been to Seoul University Festival before? Is it worth going?',
    sender: 'JaneSmith',
    timestamp: new Date(2023, 4, 20, 14, 30),
    isCurrentUser: false,
  },
  {
    id: '2',
    text: 'Yes! I went last year. Amazing performances and great food stalls.',
    sender: 'MusicLover42',
    timestamp: new Date(2023, 4, 20, 14, 45),
    isCurrentUser: false,
  },
  {
    id: '3',
    text: "The lineup looks great this year. I'm definitely going!",
    sender: 'CurrentUser',
    timestamp: new Date(2023, 4, 20, 15, 10),
    isCurrentUser: true,
  },
  {
    id: '4',
    text: 'Does anyone know if tickets sell out quickly?',
    sender: 'FestivalNewbie',
    timestamp: new Date(2023, 4, 20, 15, 25),
    isCurrentUser: false,
  },
];

export default function DiscussionsScreen() {
  const { colorScheme } = useColorScheme();
  const colors = Colors[colorScheme];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim().length === 0) return;

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'CurrentUser',
      timestamp: new Date(),
      isCurrentUser: true,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageContainer,
        item.isCurrentUser
          ? styles.currentUserMessage
          : styles.otherUserMessage,
        { backgroundColor: item.isCurrentUser ? colors.primary : colors.card },
      ]}
    >
      {!item.isCurrentUser && (
        <View style={styles.avatarContainer}>
          <User size={20} color={colors.text} />
        </View>
      )}
      <View style={styles.messageContent}>
        {!item.isCurrentUser && (
          <Typography variant="bodySmall" semibold color={colors.text}>
            {item.sender}
          </Typography>
        )}
        <Typography
          variant="body"
          color={item.isCurrentUser ? '#FFFFFF' : colors.text}
        >
          {item.text}
        </Typography>
        <Typography
          variant="caption"
          color={
            item.isCurrentUser
              ? 'rgba(255, 255, 255, 0.7)'
              : colors.tabIconDefault
          }
          style={styles.timestamp}
        >
          {item.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Typography>
      </View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}
    >
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          inverted={false}
        />

        <View style={[styles.inputContainer, { backgroundColor: colors.card }]}>
          <TextInput
            style={[
              styles.input,
              { color: colors.text, backgroundColor: colors.background },
            ]}
            placeholder="Type a message..."
            placeholderTextColor={colors.tabIconDefault}
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendButton, { backgroundColor: colors.primary }]}
            onPress={handleSendMessage}
            disabled={newMessage.trim().length === 0}
          >
            <Send size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  messagesList: {
    padding: 16,
  },
  messageContainer: {
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    maxWidth: '80%',
    flexDirection: 'row',
  },
  currentUserMessage: {
    alignSelf: 'flex-end',
  },
  otherUserMessage: {
    alignSelf: 'flex-start',
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E1E1E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  messageContent: {
    flex: 1,
  },
  timestamp: {
    alignSelf: 'flex-end',
    marginTop: 4,
    fontSize: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 120,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
