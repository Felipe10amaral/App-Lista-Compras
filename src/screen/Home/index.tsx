import { StatusBar } from 'expo-status-bar';
import { Text, View, Image } from 'react-native';
import {styles} from './styles'

export function Home() {
  return (
    <View style={styles.Container}>
      <Image 
        style={styles.logo}
        source={require('../../assets/logo.png')} 
    />
    </View>
  );
}


