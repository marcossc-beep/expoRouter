import { Stack } from 'expo-router';

export default function App() {

const [searchText, setSearchText] = useState('');

return (

  <TextInput onChangeText={setSearchText} placeholder='Buscar...' />

);



  return <Stack />;
}
