import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { api } from '../lib/api';

interface DashboardStats {
  totalCases: number;
  activeCases: number;
  completedCases: number;
  pendingMessages: number;
  notifications: number;
}

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuthStore();
  
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      // Mock data - in real app, this would be an API call
      const mockStats: DashboardStats = {
        totalCases: user?.role === 'LAWYER' ? 12 : 3,
        activeCases: user?.role === 'LAWYER' ? 8 : 2,
        completedCases: user?.role === 'LAWYER' ? 4 : 1,
        pendingMessages: 5,
        notifications: 3,
      };
      
      setStats(mockStats);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os dados');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', onPress: logout },
      ]
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'LAWYER':
        return 'Advogado';
      case 'USER':
        return 'Cliente';
      default:
        return 'Usuário';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Carregando...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userRole}>{getRoleLabel(user?.role || '')}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => navigation.navigate('Notifications' as never)}
            >
              <Ionicons name="notifications-outline" size={24} color="#374151" />
              {stats && stats.notifications > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {stats.notifications}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={handleLogout}
            >
              <Ionicons name="person-outline" size={24} color="#374151" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name="folder" size={20} color="#3b82f6" />
                <Text style={styles.statValue}>{stats?.totalCases || 0}</Text>
              </View>
              <Text style={styles.statLabel}>
                {user?.role === 'LAWYER' ? 'Casos Totais' : 'Meus Casos'}
              </Text>
            </View>
            
            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name="time" size={20} color="#f59e0b" />
                <Text style={styles.statValue}>{stats?.activeCases || 0}</Text>
              </View>
              <Text style={styles.statLabel}>Em Andamento</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name="checkmark-circle" size={20} color="#10b981" />
                <Text style={styles.statValue}>{stats?.completedCases || 0}</Text>
              </View>
              <Text style={styles.statLabel}>Concluídos</Text>
            </View>
            
            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name="chatbubble" size={20} color="#8b5cf6" />
                <Text style={styles.statValue}>{stats?.pendingMessages || 0}</Text>
              </View>
              <Text style={styles.statLabel}>Mensagens</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          
          <View style={styles.actionsContainer}>
            {user?.role === 'USER' && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('NewCase' as never)}
              >
                <View style={styles.actionIconContainer}>
                  <Ionicons name="add-circle" size={24} color="#3b82f6" />
                </View>
                <Text style={styles.actionButtonText}>Novo Caso</Text>
                <Text style={styles.actionButtonSubtext}>
                  Criar um novo caso jurídico
                </Text>
              </TouchableOpacity>
            )}
            
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Cases' as never)}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="folder-open" size={24} color="#10b981" />
              </View>
              <Text style={styles.actionButtonText}>
                {user?.role === 'LAWYER' ? 'Casos Disponíveis' : 'Meus Casos'}
              </Text>
              <Text style={styles.actionButtonSubtext}>
                {user?.role === 'LAWYER' 
                  ? 'Encontrar novos casos' 
                  : 'Acompanhar seus casos'
                }
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Messages' as never)}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="chatbubbles" size={24} color="#8b5cf6" />
              </View>
              <Text style={styles.actionButtonText}>Mensagens</Text>
              <Text style={styles.actionButtonSubtext}>
                Conversar com {user?.role === 'LAWYER' ? 'clientes' : 'advogados'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Atividades Recentes</Text>
          
          <View style={styles.activityContainer}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name="document-text" size={16} color="#3b82f6" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  {user?.role === 'LAWYER' 
                    ? 'Novo caso disponível em Direito Civil'
                    : 'Seu caso foi atualizado'
                  }
                </Text>
                <Text style={styles.activityTime}>2 horas atrás</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name="chatbubble" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  Nova mensagem recebida
                </Text>
                <Text style={styles.activityTime}>5 horas atrás</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  {user?.role === 'LAWYER' 
                    ? 'Caso concluído com sucesso'
                    : 'Documentos enviados'
                  }
                </Text>
                <Text style={styles.activityTime}>1 dia atrás</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Lawyer Subscription Info */}
        {user?.role === 'LAWYER' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Assinatura</Text>
            <View style={styles.subscriptionCard}>
              <View style={styles.subscriptionHeader}>
                <Ionicons name="shield-checkmark" size={20} color="#10b981" />
                <Text style={styles.subscriptionStatus}>Período Gratuito</Text>
              </View>
              <Text style={styles.subscriptionText}>
                Você tem acesso gratuito até 10 de julho de 2024
              </Text>
              <TouchableOpacity style={styles.subscriptionButton}>
                <Text style={styles.subscriptionButtonText}>
                  Gerenciar Assinatura
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: '#6b7280',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#3b82f6',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  profileButton: {
    padding: 4,
  },
  statsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  actionsContainer: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconContainer: {
    marginRight: 16,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  actionButtonSubtext: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
    marginTop: 2,
  },
  activityContainer: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  activityIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  subscriptionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  subscriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  subscriptionStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
    marginLeft: 8,
  },
  subscriptionText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  subscriptionButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  subscriptionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
}); 