import { StatusBar } from 'expo-status-bar';
import { Text, View, Image } from 'react-native';
import {styles} from './styles'
import { Button } from '../../Components/Button';

export function Home() {
  return (
    <View style={styles.Container}>
      <Image 
        style={styles.logo}
        source={require('../../assets/logo.png')} 
    />

    <Button />
    </View>
  );
}


