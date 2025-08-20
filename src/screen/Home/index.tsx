import { View, Image, TouchableOpacity, Text, FlatList, Alert } from 'react-native';
import {styles} from './styles'
import { Button } from '../../Components/Button';
import { Input } from '../../Components/Input';
import { Filter } from '../../Components/Filter';
import { FilterStatus } from '../../types/filter.status';
import { Item } from '../../Components/Item';
import { useState } from 'react';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING]


export function Home() {
  const [filter, setFilter] = useState(FilterStatus.PENDING)
  const [ description, setDescription] = useState('')
  const [items, setItems] = useState<any>([])

  function handleAdd() {
    if (!description.trim()) {
      return Alert.alert("Adicionar", "Informe a descrição para adicionar.")
    }

    const newItem = {
      id: Math.random().toString().substring(2),
      description,
      status: FilterStatus.PENDING,
    }
  }

  return (
    <View style={styles.Container}>
        <Image 
          style={styles.logo}
          source={require('../../assets/logo.png')} 
      />
  
      <View style={styles.form}>
        <Input 
          placeholder='O que você precisa comprar ?'
          onChangeText={setDescription}
        />
        <Button title='Adicionar' onPress={handleAdd} />
      </View>
      <View style={styles.content}>
        
        <View style={styles.header} >
          {
            FILTER_STATUS.map((status) => (
              <Filter 
                key={status} 
                status={status} 
                isActive={filter === status} 
                onPress={() => setFilter(status)}
              />  
            ))
          }

          <TouchableOpacity style={styles.clearButton} activeOpacity={0.8}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList 
          data={items}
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


