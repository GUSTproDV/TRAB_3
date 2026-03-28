import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4F46E5',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerShadowVisible: false,
          headerBackTitleVisible: false,
          contentStyle: {
            backgroundColor: '#F9FAFB',
          },
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'Store App', 
            headerTitleAlign: 'center',
          }} 
        />
        
        <Stack.Screen 
          name="produto/[id]" 
          options={{ 
            title: 'Detalhes do Produto',
            headerTransparent: false,
          }} 
        />
      </Stack> {/* Faltava fechar o Stack aqui */}
    </CartProvider> // Faltava fechar o CartProvider aqui
  );
} // Faltava fechar a chave da função aqui