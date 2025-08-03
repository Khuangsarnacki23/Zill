import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import MainScreen from "../MainScreen"
import Message from "../Messages"
import Shop from '../CreatePost'
const MessageStack = createNativeStackNavigator();
function MESSAGE(){
    return(
        <MessageStack.Navigator initialRouteName='Main' screenOptions={{headerShown: false}}>
            <MessageStack.Screen name = 'Main' component = {MainScreen}/>
            <MessageStack.Screen name='message' component={Message} />
        </MessageStack.Navigator>
    )
}

export default MESSAGE