import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AvatarScreen from './src/screens/AvatarScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Anasayfa">
        <Stack.Screen
          name="Anasayfa"
          component={HomeScreen}
          options={{ title: 'Ana Sayfa' }}
        />
        <Stack.Screen
          name="Avatar"
          component={AvatarScreen}
          options={{ title: 'Avatar Uygulaması' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
