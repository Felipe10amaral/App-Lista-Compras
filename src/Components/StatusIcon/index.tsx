import {CircleDashed, CircleCheck} from 'lucide-react-native'
import { FilterStatus } from '../../types/filter.status'

type Props = {
    status: FilterStatus
}

export function StatusIcon({status}: Props) {
    return status === FilterStatus.DONE ? (
            <CircleCheck size={18} color={"#2c46b1"} />
        ) : (
            <CircleDashed size={18} color={"#000"} />
        )
    
}