import * as React from "react";
import { Text, StyleSheet, View, TouchableOpacity, TextInput} from "react-native";
import { Image} from "expo-image";
import { Color, FontFamily, FontSize, Border } from "./Styles/GlobalStyles3";
import BottomBar from "./UI/BottomBar";
import * as ImagePicker from 'expo-image-picker';
import { getAuth } from "firebase/auth";
import { doc, getDoc, getDocs, collection, query, updateDoc} from "firebase/firestore";
import {useState, useEffect} from 'react'
import { FIREBASE_DB } from "../FirebaseConfig";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";

const Frame = () => {
  const storage = getStorage();

const[image, setImage] = useState(null);
const auth = getAuth();
const [followers, setFollowers] = useState(0);
const [following, setFollowing] = useState(0);
const[profileImage, setProfile] = useState('');
const[posts, setPosts] = useState([]);
const user = auth.currentUser;
console.log(user+"!!!!!");
const docRef = doc(FIREBASE_DB, "user", user.uid);
const q = query(collection(FIREBASE_DB, "posts", user.uid, "user_posts"));
const[userName, setUserName] = useState("null");
const getUsername = async () => {
    const CollectionSnap = await getDocs(q);
    const docSnap = await getDoc(docRef);
    setProfile(docSnap.get("ProfileImage"));
    console.log(docSnap);
    CollectionSnap.forEach((doc) => {
      // doc.data() is never undefined for query doc snapshots
      console.log(doc.get("card")+ "THIS IS THE IMAGES")
      const c = doc.get("card");
     posts.push(c.images[0]);
    });
    console.log(posts[2]+"@@@");
    
    if (docSnap.exists()) {
       setUserName(docSnap.get("Username"));
       setFollowing(docSnap.get("Following"));
       setFollowers(docSnap.get("Followers"));
       console.log(userName);
      }

}
useFocusEffect(
  React.useCallback(() => {
      getUsername();
    return () => {
  }
  },[])
);

  const saveProfile = async () => {
    const response = await fetch(image);
    const BLOB = await response.blob();
    const random  = Math.random().toString(36);
    const storageRef = ref(storage, `user_image/${user.uid}/${random}`);
    uploadBytes(storageRef, BLOB).then((snapshot) => {
      console.log('Uploaded a blob or file!');
      getDownloadURL(storageRef).then((URL)=>{
        updateDoc(docRef,{ProfileImage: URL});
      })
    });


  }
    const pickImage = async () => {
        
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0,
        });
    
        setImage(result.assets[0].uri);
        if (!result.canceled) {
          setImage(result.assets[0].uri);
          setProfile(result.assets[0].uri);
        } 
      };
      const navigation = useNavigation();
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
        <View style={styles.groupContainer}>
          <View style={[styles.rectangleParent, styles.groupLayout]}>
            <View style={[styles.groupChild, styles.groupLayout]} />
            <TouchableOpacity onPress = {saveProfile}>
            <Text style={[styles.editProfile, styles.settingsTypo]}>
              Save Profile
            </Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.rectangleGroup, styles.groupLayout]}>
            <View style={[styles.groupChild, styles.groupLayout]} />
            <View style={[styles.settingsWrapper, styles.editProfilePosition]}>
              <Text style={[styles.settings, styles.settingsTypo]}>
                Settings
              </Text>
            </View>
          </View>
        </View>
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
        <TouchableOpacity onPress = {pickImage}>
         <Image style = {styles.iphone143Item}
         contentFit = "cover"
         source = {require("../assets/blank.png")} />
        {(image||profileImage) && <Image source={{ uri: profileImage }} style = {[styles.iphone143Item, {borderRadius: 1000}]} contentFit = "cover"/>}

        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[0]})}>
        <View style={[styles.iphone141Inner, styles.iphone141Layout]} />
        {posts[0] && <Image style = {[styles.iphone141Inner, styles.iphone141Layout]} source = {{uri:posts[0]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[1]})}>
        <View style={[styles.rectangleView, styles.iphone141Layout]} />
        {posts[1] && <Image style = {[styles.rectangleView, styles.iphone141Layout]} source = {{uri:posts[1]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[2]})}>
        <View style={[styles.iphone141Child1, styles.iphone141Layout]} />
        {posts[2] && <Image style = {[styles.iphone141Child1, styles.iphone141Layout]} source = {{uri:posts[2]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[3]})}>
        <View style={[styles.iphone141Inner, styles.iphone142Layout]} />
        {posts[3] && <Image style = {[styles.iphone141Inner, styles.iphone142Layout]} source = {{uri:posts[3]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[4]})}>
        <View style={[styles.rectangleView, styles.iphone142Layout]} />
        {posts[4] && <Image style = {[styles.rectangleView, styles.iphone142Layout]} source = {{uri:posts[4]}}/>}
        </TouchableOpacity>
        <TouchableOpacity onPress = {() => navigation.navigate('SamplePost', {ID:user.uid, post : posts[5]})}>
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
    width: 124,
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
    left: 32,
    width: 135,
    height: 134,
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
  iphone143Item: {
    top: 55,
    left: 31,
    width: 136,
    height: 136,
    position: "absolute",
  },
});

export default Frame;

