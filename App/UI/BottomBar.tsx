import {View, StyleSheet, TouchableOpacity} from 'react-native'
import { Icon } from '@rneui/themed';
import {useNavigation} from "@react-navigation/native";
function BottomBar() {
    const navigation = useNavigation();

    return(
            <View style = {[{height:200, width:"100%", top:760, position: 'absolute'}]}>
            <View style = {{flexDirection:'row'}}>
            <TouchableOpacity onPress = {()=> navigation.navigate('Main')}>
            <Icon name = "home-outline" type = "ionicon" size = {60} style = {{paddingRight: 65,paddingTop:10, paddingLeft:35}}/>
            </TouchableOpacity>
            <TouchableOpacity onPress= {() => navigation.navigate('Create')}>
            <Icon name="add-circle-outline" type = "ionicon" size = {80} style = {{ justifyContent:'center', alignItems:'center'}}/>
            </TouchableOpacity>
            <TouchableOpacity onPress= {() => navigation.navigate('Profile')}>
            <Icon name="person-circle-outline" type = "ionicon" size = {60} style = {{paddingTop:10, paddingLeft:60}}/>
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
export default BottomBar;