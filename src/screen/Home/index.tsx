import { View, Image, TouchableOpacity, Text, FlatList } from 'react-native';
import {styles} from './styles'
import { Button } from '../../Components/Button';
import { Input } from '../../Components/Input';
import { Filter } from '../../Components/Filter';
import { FilterStatus } from '../../types/filter.status';
import { Item } from '../../Components/Item';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING]

const ITEMS = [
  {
    id: "1",
    status: FilterStatus.DONE,
    description: "1 pacote de café"
  },
  {
    id: "2",
    status: FilterStatus.PENDING,
    description: "3 pacotes de macarrão"
  },
  {
    id: "3",
    status: FilterStatus.PENDING,
    description: "3 cebolas"
  },
]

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

          <TouchableOpacity style={styles.clearButton} activeOpacity={0.8}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList 
          data={ITEMS}
          keyExtractor={item => item.id}
          renderItem={({ item}) => (
            <Item 
              data={item}
              onRemove={() => {}}
              onStatus={() => {}}
            />
          )}
          showsVerticalScrollIndicator={false} 
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => <Text style={styles.empty}> Nenhum item</Text> }      
        />
        
      </View>  
    </View>
  );
}


