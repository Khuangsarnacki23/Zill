import * as React from "react";
import { Text, StyleSheet, View, TouchableOpacity, TextInput} from "react-native";
import { Image} from "expo-image";
import { Color, FontFamily, FontSize, Border } from "./Styles/GlobalStyles3";
import BottomBar from "./UI/BottomBar";
import * as ImagePicker from 'expo-image-picker';
import { getAuth } from "firebase/auth";
import { doc, getDoc, getDocs, collection, query, setIndexConfiguration, setDoc, updateDoc, arrayUnion, increment} from "firebase/firestore";
import {useState, useEffect} from 'react'
import { FIREBASE_DB } from "../FirebaseConfig";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as firebase from 'firebase/app'

const OtherProfile = ({route}) => {
  useFocusEffect(
    React.useCallback(() => {
      console.log("HI!!")
      getUsername()
      return () => {
        console.log("WORKS")
      }
    },[route])
  );
  const navigation = useNavigation();
  const { ID } = route.params;
const[image, setImage] = useState(null);
const auth = getAuth();
const [followers, setFollowers] = useState(0);
const [following, setFollowing] = useState(0);
const[posts, setPosts] = useState([]);
const[userName, setUserName] = useState("null");
const user = auth.currentUser;
const getUsername = async () => {
  const docRef = doc(FIREBASE_DB, "user", ID);
  const q = query(collection(FIREBASE_DB, "posts", ID, "user_posts"));
    const CollectionSnap = await getDocs(q);
    const docSnap = await getDoc(docRef);
    let arr1: string[] = [];
    CollectionSnap.forEach((doc) => {
      arr1.push(doc.get("downloadURL"));
      // doc.data() is never undefined for query doc snapshots
    });
    setPosts(arr1);
    
    if (docSnap.exists()) {
      console.log(docSnap.get("Username"));
       setUserName(docSnap.get("Username"));
       console.log(userName);
       setFollowing(docSnap.get("Following"));
       setFollowers(docSnap.get("Followers"));
      }

}

const Follow = async() => {
  await updateDoc(doc(FIREBASE_DB, "user", ID), {
    userFollowers: arrayUnion(user.uid),
    Followers: increment(1)
})
await updateDoc(doc(FIREBASE_DB, "user", user.uid),{
    userFollowing: arrayUnion(ID),
    Following: increment(1)
})

}

  return (
    <View style = {{flex:1, backgroundColor:"#FFFFFF"}}>
    <View style={[styles.iphone141Parent]}>
      <View style={styles.iphone141}>
        <Text style={[styles.username, styles.photosTypo1]}>
            {userName}</Text>
        <Text style={styles.description}>Description</Text>
        <View style={styles.groupParent}>
          <View style={[styles.parent, styles.groupPosition]}>
            <Text style={[styles.text, styles.textTypo]}>{followers}</Text>
            <Text style={[styles.followers, styles.likesTypo]}>followers</Text>
          </View>
          <View style={styles.kParent}>
            <Text style={[styles.k, styles.textTypo]}>0</Text>
            <Text style={[styles.likes, styles.likesTypo]}>likes</Text>
          </View>
          <View style={[styles.group, styles.groupPosition]}>
            <Text style={[styles.text1, styles.textTypo]}>{following}</Text>
            <Text style={[styles.following, styles.likesTypo]}>following</Text>
          </View>
        </View>
        <Text style={[styles.photos, styles.photosTypo]}>Photos</Text>
        <Text style={[styles.likes1, styles.photosTypo]}>Likes</Text>
        <TouchableOpacity onPress = {Follow}>
        <View style={styles.groupContainer}>
          <View style={[styles.rectangleParent, styles.groupLayout]}>
            <View style={[styles.groupChild, styles.groupLayout]} />
            <Text style={[styles.editProfile, styles.settingsTypo]}>
              Follow
            </Text>
            </View>
        </View>
        </TouchableOpacity>
        <Image
          style={styles.iphone141Child}
          contentFit="cover"
          source={require("../assets/line-1.png")}
        />
        <Image
          style={styles.iphone141Item}
          contentFit="cover"
          source={require("../assets/ellipse-4.png")}
        />
         <Image style = {styles.iphone141Item}
         contentFit = "cover"
         source = {require("../assets/blank.png")} />
        {image && <Image source={{ uri: image }} style = {[styles.iphone141Item, {borderRadius: 500}]} contentFit = "cover"/>}
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[0]})}>
        <View style={[styles.iphone141Inner, styles.iphone141Layout]} />
        {posts[0] && <Image style = {[styles.iphone141Inner, styles.iphone141Layout]} source = {{uri:posts[0]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[1]})}>
        <View style={[styles.rectangleView, styles.iphone141Layout]} />
        {posts[1] && <Image style = {[styles.rectangleView, styles.iphone141Layout]} source = {{uri:posts[1]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[2]})}>
        <View style={[styles.iphone141Child1, styles.iphone141Layout]} />
        {posts[2] && <Image style = {[styles.iphone141Child1, styles.iphone141Layout]} source = {{uri:posts[2]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[3]})}>
        <View style={[styles.iphone141Inner, styles.iphone142Layout]} />
        {posts[3] && <Image style = {[styles.iphone141Inner, styles.iphone142Layout]} source = {{uri:posts[3]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[4]})}>
        <View style={[styles.rectangleView, styles.iphone142Layout]} />
        {posts[4] && <Image style = {[styles.rectangleView, styles.iphone142Layout]} source = {{uri:posts[4]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:ID, post : posts[5]})}>
        <View style={[styles.iphone141Child1, styles.iphone142Layout]} />
        {posts[5] && <Image style = {[styles.iphone141Child1, styles.iphone142Layout]} source = {{uri:posts[5]}}/>}
        </TouchableOpacity>
              <BottomBar/>
      </View>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  photosTypo1: {
    color: Color.colorGray,
    fontFamily: FontFamily.inriaSerifBold,
    fontWeight: "700",
  },
  groupPosition: {
    width: 61,
    left: "50%",
    position: "absolute",
  },
  textTypo: {
    color: Color.colorBlack,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    lineHeight: 21,
    fontSize: FontSize.size_5xl,
    textAlign: "left",
    top: 0,
    position: "absolute",
  },
  likesTypo: {
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    lineHeight: 12,
    fontSize: FontSize.size_sm,
    color: Color.colorDimgray,
    textAlign: "left",
    position: "absolute",
  },
  photosTypo: {
    lineHeight: 16,
    fontSize: FontSize.size_lg,
    top: 366,
    textAlign: "left",
    position: "absolute",
  },
  groupLayout: {
    width: 240,
    height: 35,
    top: 0,
    position: "absolute",
  },
  settingsTypo: {
    color: Color.colorWhite,
    lineHeight: 13,
    fontSize: FontSize.size_mini,
    fontFamily: FontFamily.inriaSerifRegular,
  },
  editProfilePosition: {
    top: "50%",
    left: "50%",
    position: "absolute",
  },
  iphone141Layout: {
    height: 160,
    width: 113,
    backgroundColor: Color.colorGainsboro,
    borderRadius: Border.br_9xs,
    top: 416,
    position: "absolute",
  },
  iphone142Layout:{
    height: 160,
    width: 113,
    backgroundColor: Color.colorGainsboro,
    borderRadius: Border.br_9xs,
    top: 590,
    position: "absolute",
  },
  username: {
    marginLeft: 24,
    top: 100,
    fontSize: 20,
    textAlign: "left",
    left: "50%",
    position: "absolute",
  },
  description: {
    marginLeft: 31,
    top: 135,
    paddingTop:2,
    fontSize: 13,
    lineHeight: 11,
    color: Color.colorDimgray,
    fontFamily: FontFamily.inriaSerifRegular,
    textAlign: "left",
    left: "50%",
    position: "absolute",
  },
  text: {
    marginLeft: -20.5,
    left: "50%",
    paddingTop:5,
  },
  followers: {
    top: 29,
    paddingTop:5,
    fontWeight: "500",
    lineHeight: 12,
    fontSize: FontSize.size_sm,
    left: 0,
  },
  parent: {
    marginLeft: -121,
    height: 41,
    top: 0,
  },
  k: {
    left: 0,
    paddingTop:5,
  },
  likes: {
    marginLeft: -15,
    top: 29,
    fontWeight: "500",
    lineHeight: 12,
    fontSize: FontSize.size_sm,
    left: "50%",
    paddingTop:5,
  },
  kParent: {
    left: 196,
    width: 46,
    height: 41,
    top: 0,
    position: "absolute",
  },
  text1: {
    marginLeft: -14.5,
    left: "50%",
    paddingTop:5,
  },
  following: {
    marginLeft: -30.5,
    top: 28,
    left: "50%",
    paddingTop:5,
  },
  group: {
    marginLeft: -23,
    top: 1,
    height: 40,
  },
  groupParent: {
    marginLeft: -127,
    top: 211,
    width: 242,
    height: 45,
    left: "50%",
    position: "absolute",
  },
  photos: {
    left: 59,
    width: 68,
    height: 17,
    color: Color.colorGray,
    fontFamily: FontFamily.inriaSerifBold,
    fontWeight: "700",
  },
  likes1: {
    left: 260,
    color: "#9b9494",
    fontFamily: FontFamily.inriaSerifRegular,
    lineHeight: 16,
    fontSize: FontSize.size_lg,
    top: 366,
  },
  groupChild: {
    borderRadius: Border.br_2xs,
    backgroundColor: Color.colorBlack,
    left: 0,
  },
  editProfile: {
    marginTop: -5.5,
    marginLeft: -40,
    width: 80,
    height: 15,
    top: "50%",
    left: "50%",
    position: "absolute",
    textAlign: "center",
  },
  rectangleParent: {
    left: 0,
  },
  settings: {
    textAlign: "center",
    width: 83,
  },
  settingsWrapper: {
    marginTop: -16,
    marginLeft: -51,
    flexDirection: "row",
    padding: 10,
  },
  rectangleGroup: {
    left: 130,
  },
  groupContainer: {
    top: 268,
    left: 68,
    width: 254,
    height: 35,
    position: "absolute",
  },
  iphone141Child: {
    marginLeft: -178,
    top: 397,
    width: 327,
    height: 1,
    left: "50%",
    position: "absolute",
  },
  iphone141Item: {
    top: 55,
    left: 35,
    width: 133,
    height: 130,
    position: "absolute",
  },
  iphone141Inner: {
    left: 14,
  },
  rectangleView: {
    left: 134,
  },
  iphone141Child1: {
    left: 251,
  },
  iphone141: {
    backgroundColor: "#FFFFFF",
    width: 390,
    overflow: "hidden",
    left: 0,
    top: 0,
    position: "absolute",
    height: 844,
  },
  iphone141Parent: {
    flex: 1,
    width: "100%",
    height: 800,
  },
});

export default OtherProfile;

