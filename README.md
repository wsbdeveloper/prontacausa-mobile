# JustConnect Mobile

App mobile para a plataforma JustConnect - conectando pessoas que precisam de orientação jurídica com advogados especializados.

## 🚀 Tecnologias

- React Native
- TypeScript
- Expo
- React Navigation
- Zustand (Estado global)
- Axios (HTTP client)
- Socket.io (Chat em tempo real)
- React Hook Form + Yup (Validação de formulários)

## 📱 Funcionalidades

### Para Usuários:
- Cadastro e login
- Criação de casos jurídicos
- Upload de documentos
- Acompanhamento de casos
- Chat com advogados
- Notificações push

### Para Advogados:
- Cadastro com validação OAB
- Visualização de casos disponíveis
- Manifestação de interesse
- Dashboard com estatísticas
- Chat com clientes
- Gerenciamento de assinaturas

## 🛠️ Instalação

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn
- Expo CLI
- Dispositivo físico ou emulador

### Passos

1. **Clone o repositório**
```bash
git clone <repository-url>
cd prontocausa/mobile
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
# Configure o arquivo src/lib/config.ts com a URL do seu backend
```

4. **Execute o projeto**
```bash
npm start
```

5. **Execute no dispositivo**
- Use o app Expo Go para scanear o QR code
- Ou execute em um emulador Android/iOS

## 📂 Estrutura do Projeto

```
mobile/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── api.ts       # Cliente HTTP
│   │   └── config.ts    # Configurações
│   ├── navigation/      # Navegação
│   │   └── AppNavigator.tsx
│   ├── screens/         # Telas do app
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── CasesScreen.tsx
│   │   ├── MessagesScreen.tsx
│   │   └── ChatScreen.tsx
│   ├── store/           # Estado global (Zustand)
│   │   └── authStore.ts
│   └── types/           # Tipos TypeScript
│       └── index.ts
├── App.tsx              # Componente principal
├── app.json             # Configuração Expo
└── package.json
```

## 🔧 Configuração

### API Backend
Configure a URL do backend em `src/lib/config.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com',
  TIMEOUT: 10000,
};
```

### Cores e Tema
O app usa o mesmo sistema de cores do web:
- Azul principal: `#3b82f6`
- Cinza: `#6b7280`
- Verde: `#10b981`
- Vermelho: `#ef4444`

## 📱 Navegação

### Estrutura de Navegação
```
AuthNavigator (usuário não logado)
├── LoginScreen
└── RegisterScreen

MainNavigator (usuário logado)
├── TabNavigator
│   ├── Dashboard
│   ├── Cases
│   └── Messages
└── ChatScreen (modal)
```

### Navegação por Perfil
- **Usuários**: Podem criar casos e conversar com advogados
- **Advogados**: Podem visualizar casos disponíveis e conversar com clientes

## 🗂️ Estado Global

O app usa Zustand para gerenciar o estado:

```typescript
// Autenticação
const { user, login, logout, checkAuth } = useAuthStore();

// Verificar se usuário está logado
if (user) {
  // Usuário autenticado
}
```

## 📊 Funcionalidades Principais

### Autenticação
- Login com email/senha
- Registro diferenciado para usuários e advogados
- Validação de OAB para advogados
- Tokens JWT com refresh automático

### Casos Jurídicos
- Criação de casos com categorias
- Upload de documentos
- Filtros por categoria e prioridade
- Status: Aberto, Em Andamento, Fechado

### Chat em Tempo Real
- Socket.io para mensagens instantâneas
- Histórico de conversas
- Indicadores de digitação
- Envio de arquivos

## 🔐 Segurança

- Tokens JWT armazenados com AsyncStorage
- Interceptors para refresh automático
- Validação de entrada com Yup
- Sanitização de dados

## 🚦 Scripts Disponíveis

```bash
# Iniciar projeto
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar no web
npm run web

# Tipo checking
npm run type-check

# Linting
npm run lint
```

## 📚 Bibliotecas Principais

```json
{
  "@react-navigation/native": "Navegação",
  "@react-navigation/bottom-tabs": "Tabs inferiores",
  "@react-navigation/stack": "Navegação stack",
  "zustand": "Estado global",
  "axios": "HTTP client",
  "react-hook-form": "Formulários",
  "yup": "Validação",
  "socket.io-client": "Chat tempo real",
  "@react-native-async-storage/async-storage": "Armazenamento local"
}
```

## 🎨 Design System

O app segue o design system do JustConnect:

### Cores
- **Primary**: `#3b82f6` (Azul)
- **Secondary**: `#6b7280` (Cinza)
- **Success**: `#10b981` (Verde)
- **Warning**: `#f59e0b` (Amarelo)
- **Error**: `#ef4444` (Vermelho)

### Tipografia
- **Heading**: Font weight 600-700
- **Body**: Font weight 400
- **Small**: Font weight 400, tamanho reduzido

## 📱 Compatibilidade

- **Android**: 6.0+ (API 23+)
- **iOS**: 12.0+
- **Expo SDK**: 49+

## 🔄 Integração com Backend

O app mobile consome a mesma API REST do backend:

```typescript
// Exemplo de uso da API
const { data } = await api.get('/cases');
const response = await api.post('/auth/login', credentials);
```

## 📈 Monitoramento

- Logs de erro integrados
- Tracking de navegação
- Métricas de performance
- Crash reporting (produção)

## 🚀 Deploy

### Expo Build
```bash
# Build para Android
expo build:android

# Build para iOS
expo build:ios
```

### App Store / Play Store
- Siga as diretrizes de cada plataforma
- Configure os metadados apropriados
- Teste em dispositivos reais

## 📞 Suporte

Para suporte técnico:
- Email: tech@justconnect.com
- Documentação: /docs
- Issues: GitHub Issues

---

**JustConnect Mobile** - Conectando pessoas com a justiça 👨‍⚖️📱
