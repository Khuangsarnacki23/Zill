import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";
import MainScreen from "../MainScreen"
import Message from "../Messages"
import Shop from "../CreatePost"
import UserProfile from '../UserProfile'
import OtherProfile from '../OtherProfile'
import getUsername from '../OtherProfile'
import SamplePost from "../UI/SamplePost";
import CreateScreen from "../NewPost";
const mainStack = createNativeStackNavigator();
function MAIN(){
    return(
        <mainStack.Navigator initialRouteName='Main' screenOptions={{headerShown: false, animation:'none'}}>
            <mainStack.Screen name = 'Main' component = {MainScreen} initialParams={{post:"null"}}/>
            <mainStack.Screen name='message' component={Message} /> 
            <mainStack.Screen name = 'Create' component = {CreateScreen}/>
            <mainStack.Screen name = 'Profile' component = {UserProfile}/>
            <mainStack.Screen name = "OtherProfile" component = {OtherProfile}/>
            <mainStack.Screen name = 'SamplePost' component = {SamplePost}/>
        </mainStack.Navigator>
    )
}

export default MAIN