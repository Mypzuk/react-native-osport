
import { StackNavigationProp } from "@react-navigation/stack"

export type StackParamList ={
  Login: object | undefined
  CodeInput: object | undefined
  Acquaintance: object | undefined
  Profile: object | undefined
  MainTab: object | undefined
  Main: object | undefined

}


export type TScreenProps = StackNavigationProp<StackParamList>

