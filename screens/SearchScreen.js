import React, { useState } from "react";
import axios from "axios";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  LayoutAnimation,
  UIManager,
  FlatList,
  Text,
  TouchableOpacity,
} from "react-native";
import { TextInput, IconButton } from "react-native-paper";
import { WebView } from "react-native-webview";
import Icon from "react-native-vector-icons/MaterialIcons"; // Add this import

const SESSION_ID = "my-fixed-session-123";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [hasMessages, setHasMessages] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const [isFormFilled, setIsFormFilled] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = { id: Date.now().toString(), text: message, sender: "user" };
    
    // Trigger animation before state changes
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    setMessages(prev => [...prev, userMessage]);
    setMessage("");
    setHasMessages(true);

    try {
      const response = await axios.post(
        "https://cosmotell.app.n8n.cloud/webhook/webhook01",
        { message: userMessage.text, sessionId: SESSION_ID }
      );

      const botMessage = {
        id: Date.now().toString() + "-bot",
        text: response.data.reply || "Бот ответил...",
        sender: "bot",
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Ошибка запроса:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.sender === "user" ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text style={item.sender === "user" ? styles.userText : styles.botText}>
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: hasMessages ? "flex-start" : "center",
          paddingVertical: 10,
          paddingBottom: hasMessages ? 80 : 10, // Add bottom padding when messages exist
        }}
      />

      {/* Improved floating button */}
      {!isFormFilled && messages.length > 0 && !showWebView && (
        <TouchableOpacity 
          style={styles.floatingButton}
          onPress={() => setShowWebView(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.floatingButtonText}>Заполнить анкету</Text>
          <Icon name="stars" size={24} color="#fff" />
        </TouchableOpacity>
      )}

      {/* WebView с астрологической формой */}
      {showWebView && (
        <View style={styles.webviewContainer}>
          <WebView
            source={{ uri: 'I-NEED-URL-FOR-ASTROFORM-HERE' }}
            style={{ flex: 1 }}
            onNavigationStateChange={(navState) => {
              if (navState.url.includes('thank-you')) {
                setIsFormFilled(true);
                setShowWebView(false);
              }
            }}
          />
        </View>
      )}

      {/* Поле ввода */}
      {!showWebView && (
        <View style={[
          styles.inputContainer,
          hasMessages && styles.inputContainerFixed
        ]}>
          <TextInput
            placeholder="Напиши сообщение..."
            value={message}
            onChangeText={setMessage}
            mode="flat"
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            cursorColor="black"
            style={styles.textInput}
            selectionColor="violet"
          />

          <IconButton
            icon="send"
            size={24}
            style={styles.sendButton}
            onPress={handleSend}
          />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  chatContainerCentered: {
    justifyContent: "center",
  },
  chatContainerWithMessages: {
    justifyContent: "space-between",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 5,
    elevation: 2,
    marginTop: 20,
  },
  textInput: {
    flex: 1,
    backgroundColor: "transparent",
    marginRight: 5,
    height: 40,
  },
  sendButton: {
    backgroundColor: "#667eea",
    borderRadius: 20,
  },
  messageBubble: {
    maxWidth: "75%",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 4,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: "#667eea",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  botBubble: {
    backgroundColor: "#e0e0e0",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  userText: {
    color: "#fff",
    fontSize: 16,
  },
  botText: {
    color: "#000",
    fontSize: 16,
  },
  floatingButton: {
    position: "absolute",
    bottom: 80,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ff6b35",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 28,
    elevation: 8,
    shadowColor: "#ff6b35",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    // Gradient-like effect with border
    borderWidth: 1,
    borderColor: "#ff5722",
  },
  floatingButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    marginRight: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  webviewContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    zIndex: 10,
  },
});