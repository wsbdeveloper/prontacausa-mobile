import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';

interface Conversation {
  id: string;
  caseId: string;
  caseTitle: string;
  participant: {
    name: string;
    role: 'USER' | 'LAWYER';
    oab?: string;
  };
  lastMessage: {
    text: string;
    timestamp: string;
    isFromMe: boolean;
  };
  unreadCount: number;
}

export default function MessagesScreen() {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [filteredConversations, setFilteredConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchConversations = async () => {
    try {
      // Mock data - in real app, this would be an API call
      const mockConversations: Conversation[] = [
        {
          id: '1',
          caseId: '1',
          caseTitle: 'Problema com Compra Online',
          participant: {
            name: user?.role === 'LAWYER' ? 'João Silva' : 'Dra. Maria Santos',
            role: user?.role === 'LAWYER' ? 'USER' : 'LAWYER',
            oab: user?.role === 'LAWYER' ? undefined : 'OAB/SP 123456',
          },
          lastMessage: {
            text: 'Já enviei os documentos solicitados.',
            timestamp: '2024-01-16T14:30:00Z',
            isFromMe: false,
          },
          unreadCount: 2,
        },
        {
          id: '2',
          caseId: '2',
          caseTitle: 'Rescisão de Contrato',
          participant: {
            name: user?.role === 'LAWYER' ? 'Maria Santos' : 'Dr. Carlos Pereira',
            role: user?.role === 'LAWYER' ? 'USER' : 'LAWYER',
            oab: user?.role === 'LAWYER' ? undefined : 'OAB/RJ 789012',
          },
          lastMessage: {
            text: 'Vou analisar o contrato e te retorno.',
            timestamp: '2024-01-16T10:15:00Z',
            isFromMe: true,
          },
          unreadCount: 0,
        },
        {
          id: '3',
          caseId: '3',
          caseTitle: 'Divórcio Consensual',
          participant: {
            name: user?.role === 'LAWYER' ? 'Ana Costa' : 'Dra. Paula Lima',
            role: user?.role === 'LAWYER' ? 'USER' : 'LAWYER',
            oab: user?.role === 'LAWYER' ? undefined : 'OAB/MG 456789',
          },
          lastMessage: {
            text: 'Quando podemos agendar uma reunião?',
            timestamp: '2024-01-15T16:45:00Z',
            isFromMe: false,
          },
          unreadCount: 1,
        },
      ];

      setConversations(mockConversations);
      setFilteredConversations(mockConversations);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = conversations.filter(
        conv =>
          conv.caseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredConversations(filtered);
    } else {
      setFilteredConversations(conversations);
    }
  }, [searchTerm, conversations]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchConversations();
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else {
      return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
      });
    }
  };

  const renderConversationItem = (conversation: Conversation) => (
    <TouchableOpacity
      key={conversation.id}
      style={styles.conversationItem}
      onPress={() => 
        navigation.navigate('Chat', { 
          conversationId: conversation.id,
          caseId: conversation.caseId,
          participantName: conversation.participant.name,
          caseTitle: conversation.caseTitle,
        } as never)
      }
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {conversation.participant.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        {conversation.participant.role === 'LAWYER' && (
          <View style={styles.lawyerBadge}>
            <Ionicons name="briefcase" size={10} color="#ffffff" />
          </View>
        )}
      </View>

      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.participantName} numberOfLines={1}>
            {conversation.participant.name}
          </Text>
          <Text style={styles.timestamp}>
            {formatTime(conversation.lastMessage.timestamp)}
          </Text>
        </View>

        <Text style={styles.caseTitle} numberOfLines={1}>
          {conversation.caseTitle}
        </Text>

        <View style={styles.lastMessageContainer}>
          <Text 
            style={[
              styles.lastMessage,
              conversation.unreadCount > 0 && !conversation.lastMessage.isFromMe && styles.unreadMessage
            ]} 
            numberOfLines={1}
          >
            {conversation.lastMessage.isFromMe && 'Você: '}
            {conversation.lastMessage.text}
          </Text>
          {conversation.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>
                {conversation.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mensagens</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={20} color="#374151" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar conversas..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor="#9ca3af"
          />
        </View>
      </View>

      {/* Conversations List */}
      <ScrollView
        style={styles.conversationsContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Carregando conversas...</Text>
          </View>
        ) : filteredConversations.length > 0 ? (
          filteredConversations.map(renderConversationItem)
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="chatbubbles-outline" size={48} color="#d1d5db" />
            <Text style={styles.emptyTitle}>Nenhuma conversa encontrada</Text>
            <Text style={styles.emptyDescription}>
              {searchTerm
                ? 'Tente buscar por outro termo'
                : 'Suas conversas aparecerão aqui quando você começar a trocar mensagens'
              }
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('NewMessage' as never)}
      >
        <Ionicons name="add" size={24} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  searchButton: {
    padding: 4,
  },
  searchContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#1f2937',
  },
  conversationsContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  lawyerBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#8b5cf6',
    borderRadius: 8,
    padding: 2,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  timestamp: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 8,
  },
  caseTitle: {
    fontSize: 14,
    color: '#3b82f6',
    marginBottom: 4,
  },
  lastMessageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
  },
  unreadMessage: {
    color: '#1f2937',
    fontWeight: '500',
  },
  unreadBadge: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  unreadCount: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
}); 