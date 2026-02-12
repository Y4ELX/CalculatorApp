import 'react-native-reanimated';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Slot } from 'expo-router';

const RootLayout = () => {
  return (
    <LinearGradient
      colors={['#2a2a2a', '#000']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={{ flex: 1, justifyContent: 'flex-end', padding: 20 }}
    >
      <Slot />
    </LinearGradient>
  );
};
export default RootLayout;
