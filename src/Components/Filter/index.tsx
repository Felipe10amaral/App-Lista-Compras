import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native"
import {CircleDashed, CircleCheck} from 'lucide-react-native'
import { FilterStatus } from "../../types/filter.status"
import { styles } from "./styles"

type Props = TouchableOpacityProps & {
    status: FilterStatus
    isActive: boolean
}

export function Filter({isActive, status, ...rest}: Props) {
    return(
        <TouchableOpacity 
          style={[styles.container, { opacity: isActive ? 1 : 0.5}]}
          activeOpacity={0.8}
          {...rest} 
        >

            <CircleCheck size={18} color={'#000'} />
            <CircleDashed size={18} color='#000' />

            <Text style={styles.title}>
                { status === FilterStatus.DONE ? "Comprados" : "Pendentes"}
            </Text>
        </TouchableOpacity>
    )
}