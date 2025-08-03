import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Image, StyleSheet, Text, View, TouchableHighlight, TouchableOpacity} from 'react-native'
import Message from '../Messages'
import { useNavigation } from '@react-navigation/native';


function NavBar() {
    const navigation = useNavigation();
    console.log(navigation);
    return(
        <View style = {[{backgroundColor:"#FFFFFF"},{ paddingTop:65 },{flexDirection:'row'}, {height:200}, {width:"100%"}]} >
            <View style = {[{flex:1}]}>
               <Image source = {require('../../assets/logo-black.png')} 
               style = {{height:"50%", width:"50%", resizeMode:'stretch'}}/>
            </View>
            <View style = {[{flex:1}, {alignItems:'center'}]}>
                <Text style = {[styles.Logo_text, { paddingTop:30}]}>
                            ZILL
                </Text>
            </View>
            <View style = {[{flex:1}, {alignItems:'flex-end', paddingTop:10}]}>
            <TouchableOpacity style = {{height:"100%", width:"100%", alignItems:'flex-end', paddingRight:20}} onPress= {() => navigation.navigate('message')}>
            <Image source = {require('../../assets/message-svgrepo-com.png')}
            style = {{height:"30%", width:"30%", resizeMode: 'stretch'}}/>
            </TouchableOpacity>
            </View>
        </View>





    )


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
    },
    Top:{
        flexDirection: 'row',
    },
    Logo_text: {
        fontWeight: 'bold',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 18
    }
});
export default NavBar;