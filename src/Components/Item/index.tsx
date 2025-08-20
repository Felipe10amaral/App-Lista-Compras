import {View, Text, TouchableOpacity} from 'react-native'
import {styles} from './styles'
import { FilterStatus } from '../../types/filter.status';
import { StatusIcon } from '../StatusIcon';
import { Trash2 } from 'lucide-react-native';

type ItemProps = {
    status: FilterStatus;
    description: string;
   
}


type Props = {
    data: ItemProps;
    onRemove: () => void;   
    onStatus: () => void;
}

export function Item({data, onRemove, onStatus}: Props) {

    return(
      <View style={styles.container}>  
        <TouchableOpacity activeOpacity={0.7} onPress={onStatus}>
            <View>
                <StatusIcon status={data.status} />
            </View>
        </TouchableOpacity>

        <Text style={styles.description}>
            {data.description}
        </Text>

        <TouchableOpacity activeOpacity={0.7} onPress={onRemove}>
            <Trash2 size={18} color="#828282" />
        </TouchableOpacity>
      </View>  
    )

}