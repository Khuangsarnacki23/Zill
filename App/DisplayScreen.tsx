import React from 'react';
import { KeyboardAvoidingView, ImageBackground, SafeAreaView, ActivityIndicator, TextInput, StyleSheet, View , Text, Button} from 'react-native';
import {useState, useEffect} from 'react';
import {FIREBASE_AUTH, FIREBASE_DB} from '../FirebaseConfig'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, User, onAuthStateChanged } from 'firebase/auth';
import 'firebase/firestore';
import { doc, setDoc, collection } from "firebase/firestore"; 
import { useNavigation } from "@react-navigation/native";

function DisplayScreen(props) {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const[user,setUser] = useState<User | null>(null);
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const auth = FIREBASE_AUTH;
    var SIGN_UP = false;


    const signIn = async () => {
        SIGN_UP = false;
        console.log("HELLO");
        setLoading(true);
        console.log(SIGN_UP);
        try{
            const response = await signInWithEmailAndPassword(auth,email,password);
            console.log(response);
            navigation.navigate('Main', {post : "value"});

        } catch(error){
            console.log(error)
            alert('sign Up failed' + error.message);
        }
        finally{
             setLoading(false);
        }
     }
     
     const signUp = async () => {
        SIGN_UP = true;
        setLoading(true);
        console.log(SIGN_UP + "!!!");
        try{
            const response = await createUserWithEmailAndPassword(auth,email,password);
            console.log(response);
            alert('Check your emails!');
        } catch(error){
            console.log(error)
            alert('sign Up failed' + error.message);
        }
        finally{
             setLoading(false);
        }
     }

    onAuthStateChanged(FIREBASE_AUTH, (user) => {
        if(SIGN_UP===true){
        setUser(user);
        setDoc(doc(FIREBASE_DB, "user", user.uid), {Email: email, Username: username, Followers:0, Following:0})
        console.log("RAN")
        }
    });
    

    return (
        <View style = {styles.container}>
            <KeyboardAvoidingView behavior = "padding">
            <TextInput value = {username} style = {styles.input} placeholder = "Username" autoCapitalize = "none"
            onChangeText = {(text) => setUsername(text)}/>
            <TextInput value = {email} style = {styles.input} placeholder = "Email" autoCapitalize = "none"
            onChangeText = {(text) => setEmail(text)}/>
            <TextInput secureTextEntry = {true} value = {password} style = {styles.input} placeholder = "Password" autoCapitalize = "none"
            onChangeText = {(text) => setPassword(text)}/>

            {loading ? (<ActivityIndicator size = "large" color = "#0000ff"/>
            ): (
            <>
            <Button title = "Login" onPress = {signIn}/>
            <Button title = "Sign Up" onPress = {signUp}/>
            </>)}
            </KeyboardAvoidingView>
        </View>

    );
}
const styles = StyleSheet.create({
    container:{
        marginHorizontal: 20,
        flex: 1,
        justifyContent: 'center'
    },
    input: {
        marginVertical: 4,
        height: 50,
        borderWidth: 1,
        borderRadius: 4,
        padding: 10,
        backgroundColor: '#fff'
    }
});
export default DisplayScreen;