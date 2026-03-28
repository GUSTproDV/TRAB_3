import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      {/* Adicionei um ícone visual para preencher o espaço */}
      <ThemedText style={styles.icon}>✨</ThemedText>
      
      <ThemedText type="title" style={styles.title}>
        Informações Importantes
      </ThemedText>
      
      <ThemedText style={styles.description}>
        Este é um modal de exemplo. Você pode usar este espaço para notificações ou configurações rápidas.
      </ThemedText>

      {/* Transformei o Link em um botão sólido com Pressable */}
      <Link href="/" dismissTo asChild>
        <Pressable style={styles.button}>
          <ThemedText style={styles.buttonText}>Entendi, voltar</ThemedText>
        </Pressable>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff', // Garante um fundo limpo
  },
  icon: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#64748b', // Um cinza suave (slate-500)
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#4F46E5', // Indigo moderno
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%', // Botão ocupa a largura disponível
    alignItems: 'center',
    // Sombra leve para dar profundidade
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});