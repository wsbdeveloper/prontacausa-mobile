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
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { api } from '../lib/api';

interface Case {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'CANCELLED';
  location: string;
  createdAt: string;
  updatedAt: string;
  user: {
    name: string;
    city: string;
    state: string;
  };
  lawyer?: {
    name: string;
    oab: string;
  };
}

export default function CasesScreen() {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  
  const [cases, setCases] = useState<Case[]>([]);
  const [filteredCases, setFilteredCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');

  const categories = [
    'Direito Civil',
    'Direito Penal',
    'Direito Trabalhista',
    'Direito do Consumidor',
    'Direito Tributário',
    'Direito Empresarial',
    'Direito Família',
    'Direito Imobiliário',
    'Direito Previdenciário',
    'Direito Administrativo',
  ];

  const fetchCases = async () => {
    try {
      // Mock data - in real app, this would be an API call
      const mockCases: Case[] = [
        {
          id: '1',
          title: 'Problema com Compra Online',
          description: 'Produto não chegou e loja não responde',
          category: 'Direito do Consumidor',
          priority: 'HIGH',
          status: 'OPEN',
          location: 'São Paulo, SP',
          createdAt: '2024-01-15T10:00:00Z',
          updatedAt: '2024-01-15T10:00:00Z',
          user: {
            name: 'João Silva',
            city: 'São Paulo',
            state: 'SP',
          },
        },
        {
          id: '2',
          title: 'Rescisão de Contrato',
          description: 'Empresa não pagou verbas rescisórias',
          category: 'Direito Trabalhista',
          priority: 'URGENT',
          status: 'IN_PROGRESS',
          location: 'Rio de Janeiro, RJ',
          createdAt: '2024-01-10T14:30:00Z',
          updatedAt: '2024-01-16T09:15:00Z',
          user: {
            name: 'Maria Santos',
            city: 'Rio de Janeiro',
            state: 'RJ',
          },
          lawyer: {
            name: 'Dr. Carlos Pereira',
            oab: 'OAB/RJ 123456',
          },
        },
        {
          id: '3',
          title: 'Divórcio Consensual',
          description: 'Casal deseja divórcio amigável',
          category: 'Direito Família',
          priority: 'MEDIUM',
          status: 'OPEN',
          location: 'Belo Horizonte, MG',
          createdAt: '2024-01-12T16:45:00Z',
          updatedAt: '2024-01-12T16:45:00Z',
          user: {
            name: 'Ana Costa',
            city: 'Belo Horizonte',
            state: 'MG',
          },
        },
      ];

      // Filter cases based on user role
      if (user?.role === 'USER') {
        // Show only user's cases
        const userCases = mockCases.filter(case => case.user.name === user.name);
        setCases(userCases);
        setFilteredCases(userCases);
      } else {
        // Show all available cases for lawyers
        setCases(mockCases);
        setFilteredCases(mockCases);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os casos');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [user]);

  useEffect(() => {
    let filtered = cases;

    if (searchTerm) {
      filtered = filtered.filter(
        case =>
          case.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          case.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          case.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(case => case.category === selectedCategory);
    }

    if (selectedPriority) {
      filtered = filtered.filter(case => case.priority === selectedPriority);
    }

    setFilteredCases(filtered);
  }, [searchTerm, selectedCategory, selectedPriority, cases]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchCases();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT':
        return '#ef4444';
      case 'HIGH':
        return '#f59e0b';
      case 'MEDIUM':
        return '#3b82f6';
      case 'LOW':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'URGENT':
        return 'Urgente';
      case 'HIGH':
        return 'Alta';
      case 'MEDIUM':
        return 'Média';
      case 'LOW':
        return 'Baixa';
      default:
        return priority;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN':
        return '#3b82f6';
      case 'IN_PROGRESS':
        return '#f59e0b';
      case 'CLOSED':
        return '#10b981';
      case 'CANCELLED':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'OPEN':
        return 'Aberto';
      case 'IN_PROGRESS':
        return 'Em Andamento';
      case 'CLOSED':
        return 'Fechado';
      case 'CANCELLED':
        return 'Cancelado';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const renderCaseCard = (case_: Case) => (
    <TouchableOpacity
      key={case_.id}
      style={styles.caseCard}
      onPress={() => navigation.navigate('CaseDetail', { caseId: case_.id } as never)}
    >
      <View style={styles.caseHeader}>
        <Text style={styles.caseTitle} numberOfLines={2}>
          {case_.title}
        </Text>
        <View style={styles.caseBadges}>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(case_.priority) }]}>
            <Text style={styles.priorityText}>{getPriorityLabel(case_.priority)}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(case_.status) }]}>
            <Text style={styles.statusText}>{getStatusLabel(case_.status)}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.caseDescription} numberOfLines={3}>
        {case_.description}
      </Text>

      <View style={styles.caseInfo}>
        <View style={styles.infoRow}>
          <Ionicons name="pricetag" size={14} color="#6b7280" />
          <Text style={styles.infoText}>{case_.category}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location" size={14} color="#6b7280" />
          <Text style={styles.infoText}>{case_.location}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="time" size={14} color="#6b7280" />
          <Text style={styles.infoText}>{formatDate(case_.createdAt)}</Text>
        </View>
      </View>

      {user?.role === 'LAWYER' && (
        <View style={styles.clientInfo}>
          <Ionicons name="person" size={16} color="#3b82f6" />
          <Text style={styles.clientName}>
            {case_.user.name} • {case_.user.city}, {case_.user.state}
          </Text>
        </View>
      )}

      {case_.lawyer && (
        <View style={styles.lawyerInfo}>
          <Ionicons name="briefcase" size={16} color="#8b5cf6" />
          <Text style={styles.lawyerName}>
            {case_.lawyer.name} • {case_.lawyer.oab}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          {user?.role === 'LAWYER' ? 'Casos Disponíveis' : 'Meus Casos'}
        </Text>
        {user?.role === 'USER' && (
          <TouchableOpacity
            style={styles.newCaseButton}
            onPress={() => navigation.navigate('NewCase' as never)}
          >
            <Ionicons name="add" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar casos..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor="#9ca3af"
          />
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
        >
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedCategory === '' && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedCategory('')}
          >
            <Text style={[
              styles.filterButtonText,
              selectedCategory === '' && styles.filterButtonTextActive,
            ]}>
              Todos
            </Text>
          </TouchableOpacity>
          
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterButton,
                selectedCategory === category && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedCategory === category && styles.filterButtonTextActive,
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Cases List */}
      <ScrollView
        style={styles.casesContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Carregando casos...</Text>
          </View>
        ) : filteredCases.length > 0 ? (
          <>
            {filteredCases.map(renderCaseCard)}
            <View style={styles.resultsSummary}>
              <Text style={styles.resultsSummaryText}>
                {filteredCases.length} caso(s) encontrado(s)
              </Text>
            </View>
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="folder-open" size={48} color="#d1d5db" />
            <Text style={styles.emptyTitle}>Nenhum caso encontrado</Text>
            <Text style={styles.emptyDescription}>
              {searchTerm || selectedCategory
                ? 'Tente ajustar os filtros de busca'
                : user?.role === 'LAWYER'
                ? 'Não há casos disponíveis no momento'
                : 'Você ainda não criou nenhum caso'
              }
            </Text>
            {user?.role === 'USER' && !searchTerm && !selectedCategory && (
              <TouchableOpacity
                style={styles.createCaseButton}
                onPress={() => navigation.navigate('NewCase' as never)}
              >
                <Text style={styles.createCaseButtonText}>Criar Primeiro Caso</Text>
              </TouchableOpacity>
            )}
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
  newCaseButton: {
    backgroundColor: '#3b82f6',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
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
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#1f2937',
  },
  filtersContainer: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#ffffff',
  },
  casesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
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
  caseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  caseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  caseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
    marginRight: 12,
  },
  caseBadges: {
    alignItems: 'flex-end',
    gap: 4,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  priorityText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  caseDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  caseInfo: {
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 12,
    color: '#6b7280',
  },
  clientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  clientName: {
    fontSize: 12,
    color: '#3b82f6',
    fontWeight: '500',
  },
  lawyerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  lawyerName: {
    fontSize: 12,
    color: '#8b5cf6',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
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
    marginBottom: 24,
  },
  createCaseButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createCaseButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  resultsSummary: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  resultsSummaryText: {
    fontSize: 12,
    color: '#6b7280',
  },
}); 