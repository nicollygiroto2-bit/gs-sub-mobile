import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { Rotas } from './src/models/Rotas';
import { Lista } from './src/screens/Lista';
import { Detalhes } from './src/screens/Detalhes';
import { Formulario } from './src/screens/Formulario';

const Stack = createNativeStackNavigator<Rotas>();

export default function App() {
  return <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#215b44' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="Lista" component={Lista} options={{ title: 'Antes de Vencer' }} />
      <Stack.Screen name="Detalhes" component={Detalhes} options={{ title: 'Detalhes do alimento' }} />
      <Stack.Screen name="Formulario" component={Formulario} options={{ title: 'Formulário' }} />
    </Stack.Navigator>
  </NavigationContainer>;
}
