import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import MainScreen from "../MainScreen"
import Message from "../Messages"
import Shop from '../CreatePost'
import CreateScreen from '../NewPost'
const CreateStack = createNativeStackNavigator();
function HOME(){
    return(
        <CreateStack.Navigator initialRouteName='Main' screenOptions={{headerShown: false}}>
            <CreateStack.Screen name = 'Main' component = {MainScreen}/>
            <CreateStack.Screen name='Create' component={CreateScreen} />
        </CreateStack.Navigator>
    )
}

export default HOME