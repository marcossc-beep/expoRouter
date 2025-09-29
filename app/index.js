import { useRouter } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Bem-vindo ao expo-router!</Text>
      <Text>Edite app/index.js para começar.</Text>
      <TouchableOpacity onPress={() => router.push('/sobre')}>
        <Text>Ir para Sobre</Text>
      </TouchableOpacity>
    </View>
  );
}
