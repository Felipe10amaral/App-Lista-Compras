import {TextInput, TextInputProps} from 'react-native'
import { stlyes } from './styles'


export function Input({ ...rest}: TextInputProps) {
    return(
        <TextInput
            style={stlyes.container}
            placeholderTextColor="#74798b"
            {...rest}
        />
    
    )
}