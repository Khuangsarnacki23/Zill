import * as React from "react";
import {useState} from "react";
import { Image } from "expo-image";
import { StyleSheet, Text, View, ImageBackground, TextInput, FlatList } from "react-native";
import { Color, FontFamily, FontSize, Padding, Border } from "../Styles/GlobalStyles";
import {useFonts} from 'expo-font';
import { TouchableOpacity} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { collection, query, where, getDocs } from "firebase/firestore";
import { FIREBASE_DB } from "../../FirebaseConfig";

function FigmaNAV(){
    const [Users, setUsers] = useState([]);
    var size = Users.length;
    const [fontsLoaded, error] = useFonts({
        "Inter-Regular": require("../../assets/fonts/Inter-Regular.ttf"),
        "Inter-Medium": require("../../assets/fonts/Inter-Medium.ttf"),
        "Inter-SemiBold": require("../../assets/fonts/Inter-SemiBold.ttf"),
        "Inter-Bold": require("../../assets/fonts/Inter-Bold.ttf"),
        "InriaSerif-Regular": require("../../assets/fonts/InriaSerif-Regular.ttf"),
        "InriaSerif-Bold": require("../../assets/fonts/InriaSerif-Bold.ttf"),
      });

      function extractColumn(arr, column) {
        return arr.map(x => x[column])
      }

      const fetchUsers = async(search) => {
        const q = query(collection(FIREBASE_DB, "user"));
        const querySnapshot = await getDocs(q);
        let arr1: string[][] = [];
        querySnapshot.forEach((doc) => {
          var name = doc.get("Username");
          if(name.indexOf(search)!=-1){
            arr1.push([name,doc.id]);
          }
        });
        setUsers(arr1);
        console.log(arr1);
      } 

      const navigation = useNavigation();
    return(
<View>
<View style={[styles.navigation, styles.navigationPosition]}>
          <View style={styles.items}>
          <View style={[styles.button2, styles.buttonShadowBox]}>
          <TouchableOpacity onPress= {() => navigation.navigate('message')}>
              <Text style={[styles.messages, styles.pageTypo]}>Messages</Text>
        </TouchableOpacity>
            </View>
          </View>
          <Text style={[styles.zill, styles.zillFlexBox]}>ZILL</Text>
          <View style={[styles.searchInput, styles.dividerBorder]}>
            <Image
              style={styles.searchIcon}
              contentFit="cover"
              source={require("../../assets/search.png")}
            />
            <TextInput style={styles.label} numberOfLines={1} placeholder = "Search" onChangeText={(search) => fetchUsers(search)}/>
          </View>
        </View>
        <View style = {[styles.searchBox, {borderWidth:1},{borderColor:"black"}, {borderRadius:6}]}>
          <FlatList
            numColumns = {1}
            horizontal = {false}
            data = {Users}
            renderItem = {({item}) => (
              <TouchableOpacity onPress = {() => navigation.navigate('OtherProfile', {ID:item[1]}
              )}>
              <Text style = {{alignContent:'center', paddingLeft:45, fontSize:18}}>
                {item[0]}
              </Text>
              </TouchableOpacity>
            )}
            />
        </View>
        </View>

    );
}
const styles = StyleSheet.create({
    messages: {
        fontFamily: "InriaSerif-Regular",
        color: Color.colorWhite,
        lineHeight: 24,
      },
      button2: {
        width: 111,
      },
      items: {
        top: 30,
        right: 8,
        width: 102,
        justifyContent: "flex-end",
        alignItems: "center",
        flexDirection: "row",
        position: "absolute",
      },
      zill: {
        top: 41,
        left: 15,
        fontSize: 30,
        lineHeight: 30,
        fontFamily: "InriaSerif-Bold",
        display: "flex",
        width: 113,
        height: 30,
        fontWeight: "700",
        alignItems: "center",
        position: "absolute",
      },
      label: {
        lineHeight: 24,
        marginLeft: 12,
        fontSize: FontSize.smallText_size,
        fontFamily: FontFamily.presetsBody2,
        color: Color.colorGray,
        textAlign: "left",
        overflow: "hidden",
        flex: 1,
      },
      searchInput: {
        top: 33,
        left: 90,
        borderColor: "#e0e0e0",
        borderWidth: 1,
        width: 181,
        height: 46,
        paddingLeft: 12,
        paddingTop: Padding.p_5xs,
        paddingRight: 16,
        paddingBottom: Padding.p_5xs,
        alignItems: "center",
        flexDirection: "row",
        borderRadius: Border.br_5xs,
        backgroundColor: Color.colorWhite,
      },
      navigation: {
        top: 35,
        right: 0,
        height: 112,
      },
      navigationPosition: {
        left: 0,
        overflow: "hidden",
        backgroundColor: Color.colorWhite,
        position: "absolute",
      },
      buttonShadowBox: {
        paddingVertical: 14,
        paddingHorizontal: 10,
        backgroundColor: Color.colorBlack,
        shadowOpacity: 1,
        elevation: 3,
        shadowRadius: 2,
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowColor: "rgba(0, 0, 0, 0.05)",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: Border.br_5xs,
      },
      pageTypo: {
        lineHeight: 24,
        fontSize: FontSize.smallText_size,
        textAlign: "left",
      },
      zillFlexBox: {
        textAlign: "left",
        color: Color.colorBlack,
      },
      dividerBorder: {
        borderStyle: "solid",
        position: "absolute",
      },
      searchIcon: {
        width: 24,
        height: 24,
        overflow: "hidden",
      },
      searchBox: {
        top: 112,
        left:93,
        width: 180,
        flexWrap: 'wrap',
        position:"absolute",
      },


        



})

export default FigmaNAV