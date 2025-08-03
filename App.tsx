import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Dimensions, TouchableWithoutFeedback, TouchableOpacity, TouchableHighlight, Image, SafeAreaView, Button, Alert } from 'react-native';
import WelcomeScreen from "./App/WelcomeScreen"
import DisplayScreen from "./App/DisplayScreen"
import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {User, onAuthStateChanged} from 'firebase/auth'
import {useState, useEffect} from 'react';
import MainScreen from './App/MainScreen';
import {FIREBASE_AUTH} from './FirebaseConfig'
import Messages from './App/Messages'
import NavBar from './App/UI/NavBar'
import MAIN from './App/Nested/MAIN'
import FigmaNAV from './App/UI/FigmaNAV'
import { useFonts } from 'expo-font';
import BottomBar from './App/UI/BottomBar';
import SamplePost from './App/UI/SamplePost';
import {GestureHandlerRootView} from 'react-native-gesture-handler'
import CreateScreen from './App/NewPost';

const Stack = createNativeStackNavigator();
const InsideStack = createNativeStackNavigator();
const WelcomeStack = createNativeStackNavigator();
function InsideLayout(){
  return(
    <InsideStack.Navigator>
      <InsideStack.Screen name = "Main" component = {MAIN} options = {{headerShown: false}} />
    </InsideStack.Navigator>
  )
}

function WelcomeLayout(){
  return(
    <WelcomeStack.Navigator>
      <WelcomeStack.Screen name = "Welcome" component = {WelcomeScreen} options =  {{headerShown: false}}/>
      <WelcomeStack.Screen name = "second_page" component = {DisplayScreen}/>
    </WelcomeStack.Navigator>

  )

}

export default function App() {
  const[user,setUser] = useState<User | null>(null);
  const handlePress = () => console.log("Button Pressed")

  useEffect(() => {
    onAuthStateChanged(FIREBASE_AUTH, (user) => {
        console.log('user', user);
        setUser(user);
    });
    }, []);
    
  return (

<GestureHandlerRootView>
  <NavigationContainer>
  <Stack.Navigator initialRouteName='WelcomeScreen'>
        {user ? (
          <Stack.Screen name = "Main" component = {InsideLayout} options = {{headerShown: false}} initialParams={{post:"NOTHING"}}/>
        ) : (
          <Stack.Screen name = "Welcome" component =  {WelcomeLayout} options = {{headerShown: false}}/>
         )}

    </Stack.Navigator>
    
  </NavigationContainer>
</GestureHandlerRootView>

    /*
    <SafeAreaView style={styles.container}>
      <Text onPress={ ()=> console.log("TEXT CLICKED")}>Hello World</Text>
      <Text onPress = {handlePress}> HELLO </Text>
      <TouchableOpacity onPress = {() => console.log("IMAGE TAPPED")}>
      <Image source = {require('./assets/favicon.png')}/>
      </TouchableOpacity>
      <View style = {{width: 200, height: 70, backgroundColor: "dodgerblue"}}></View>
      <Image
      blurRadius = {1}
      source  = {{
        width: 200,
        height: 300,
        uri: "https://picsum.photos/200/300"}}/>
        <Button title = "Click me" onPress = {() => Alert.alert("My Title", "My Message", [
          {text: "Yes", onPress: () => console.log("YES")}, 
          {text: "No", onPress: () => console.log("NO")}])}/>
        <Button title = "Type something" onPress = {() => Alert.prompt("TYPE SOMETHING", "My message", text => console.log(text))}/>
        <View style = {{backgroundColor: "red", width: "75%", height: 75}}></View>
        <View style = {{backgroundColor: "yellow", flex: 1}}></View>
    </SafeAreaView>
    */
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
