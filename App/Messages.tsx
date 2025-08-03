import {Text, View, Button} from 'react-native'
import React from 'react'
import { FIREBASE_AUTH } from '../FirebaseConfig'
import NavBar from './UI/NavBar'

const Messages = ({navigation}:any) => {
return(
 <View style = {{backgroundColor: "#FFFFFF", flex:1, alignItems:'center', justifyContent:'center'}}>
    <Text>
        MESSAGES
    </Text>
    <Button onPress= {() => FIREBASE_AUTH.signOut()} title = 'SignOut'/>
</View>


)


} 
export default Messages
