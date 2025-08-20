import { View, Image, TouchableOpacity, Text } from 'react-native';
import {styles} from './styles'
import { Button } from '../../Components/Button';
import { Input } from '../../Components/Input';
import { Filter } from '../../Components/Filter';
import { FilterStatus } from '../../types/filter.status';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING]

export function Home() {
  return (
    <View style={styles.Container}>
        <Image 
          style={styles.logo}
          source={require('../../assets/logo.png')} 
      />
  
      <View style={styles.form}>
        <Input 
          placeholder='O que você precisa comprar ?'
        />
        <Button title='Adicionar' />
      </View>
      <View style={styles.content}>
        
        <View style={styles.header} >
          {
            FILTER_STATUS.map((status) => (
              <Filter key={status} status={status} isActive={true} />
            ))
          }

          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>
      </View>  
    </View>
  );
}


