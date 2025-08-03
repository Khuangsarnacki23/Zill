import React from 'react';
import { ImageBackground, SafeAreaView, StyleSheet, View , Text, Button} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {useState, useEffect} from 'react';
import {FIREBASE_AUTH} from '../FirebaseConfig'
import MainScreen from './MainScreen';
import { onAuthStateChanged, User } from 'firebase/auth';





function WelcomeScreen({navigation}) {
    const[user, setUser] = useState<User | null>(null);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const auth = FIREBASE_AUTH;

    

    return (
        <SafeAreaView>
        <View style = {styles.loginButton}>

        </View>
        <View style = {{width: "100%", height: 600}}>
            <Text style = {{paddingTop: "70%", textAlign: 'center', fontSize: 25}}>
                Welcome to Zilla Messaging App
            </Text>
            <Button title = "Click me to get Started" onPress = {() => navigation.navigate('second_page')}/>
        </View>
        <View style = {{backgroundColor: "yellow", width: "100%", height: 200}}>

        </View>
        </SafeAreaView>
        
    );
}
const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: "flex-end"

    },
    loginButton:{
        width: "100%",
        height: 70,
        paddingTop: 100,
        backgroundColor: "red"

    },
    ButtonType:{

    }
})
export default WelcomeScreen;