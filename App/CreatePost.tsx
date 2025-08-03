import * as React from "react";
import { StyleSheet, Platform, View, Text, TextInput, Button, TouchableOpacity, Image } from "react-native";
import { Padding, Color, Border, FontFamily, FontSize } from "./Styles/GlobalStyles2";
import {useState, useEffect} from 'react'
import * as ImagePicker from 'expo-image-picker';
import { getDownloadURL, getStorage, ref, uploadBytes} from "firebase/storage";
import { FIREBASE_DB } from "../FirebaseConfig";
import user from './DisplayScreen'
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { setDoc, doc, updateDoc, serverTimestamp, addDoc, Firestore, collection, getDoc } from "firebase/firestore";
import BottomBar from "./UI/BottomBar";
import FigmaNAV from "./UI/FigmaNAV";
const Shop = ({navigation}:any) => {
  const[image, setImage] = useState(null);
  const[caption, setCaption] = useState(null);
  const[username, setUsername] = useState(null);
  const[title, setTitle] = useState(null);
  const[ImageUpload, setImageUploaded] = useState(false);
  const storage = getStorage();
  const auth = getAuth();
  const user = auth.currentUser;
  const URL = null;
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
    } 
  };

  const uploadImage = async() => {
    const response = await fetch(image);
    const BLOB = await response.blob();
    const random  = Math.random().toString(36);
    const storageRef = ref(storage, `post/${user.uid}/${random}`);
    console.log("FIRST");
    uploadBytes(storageRef, BLOB).then((snapshot) => {
      console.log('Uploaded a blob or file!');
      setImageUploaded(true);
      getDownloadURL(storageRef).then((URL)=>{
        console.log(URL + "###");
        uploadToDatabase(URL);
      })
    });


  }


  const uploadToDatabase = async(URL: string) => {
    console.log(URL);
    const updated_at_timestamp = serverTimestamp();
    console.log(updated_at_timestamp);
    console.log(user.uid);
    const messageRef = collection(FIREBASE_DB, "posts", user.uid, "user_posts");
    const docRef = doc(FIREBASE_DB, "user", user.uid);
    const docSnap = await getDoc(docRef);
    addDoc(messageRef,{TimeStamp: updated_at_timestamp, caption: caption, title: title, downloadURL: URL, Username: docSnap.get("Username")});
    
  }

  return (
  <View style = {{backgroundColor:"#FFFFFF", flex:1}}>
  <View style = {{backgroundColor:"#FFFFFF"}}>
    <Text style={[styles.createANew, styles.labelTypo]}>
        New Post
      </Text>
      <View style={[styles.input, {backgroundColor:"#FFFFFF"}]}>
        <Text style={[styles.label, styles.labelTypo]}>CREATE</Text>
        <View style={[styles.textbox, styles.textboxBorder, {backgroundColor:"#FFFFFF"}]}>
        <TextInput placeholder = "Title" autoCapitalize = "none"
            onChangeText = {(text) => setTitle(text)}/>
        </View>
      </View>
      <Text style={[styles.content, styles.labelTypo, {backgroundColor:"#FFFFFF"}]}>Content</Text>
      <TextInput style = {[styles.shopItem, styles.textboxBorder]} multiline={true} placeholder = "Content" autoCapitalize = "none"
            onChangeText = {(text) => setCaption(text)}/>
      <View style={[styles.items5, styles.items5Layout]}>
        <View style={[styles.button2, styles.items5Layout]}>
          <TouchableOpacity onPress = {pickImage}>
          <Text style={styles.uploadImages}>Upload Images</Text>
          </TouchableOpacity>
          {image && <Image source={{ uri: image }} style = {{height:200, width:200}}/>}
        </View>
      </View>
      <View style={[styles.items6, styles.items6Position]} />
      <View style={[styles.button3, styles.items6Position]}>
      <TouchableOpacity onPress = {uploadImage}>
        <Text style={styles.uploadImages}>Create Post</Text>
      </TouchableOpacity>
      </View>
    </View>
    <BottomBar/>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationPosition: {
    left: 0,
    position: "absolute",
  },
  itemsFlexBox1: {
    alignItems: "center",
    flexDirection: "row",
  },
  buttonShadowBox: {
    paddingVertical: Padding.p_sm,
    paddingHorizontal: Padding.p_5xl,
    justifyContent: "center",
    backgroundColor: Color.black,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 2,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowColor: "rgba(0, 0, 0, 0.05)",
  },
  labelTypo: {
    color: Color.black,
    textAlign: "left",
    fontFamily: FontFamily.inriaSerifRegular,
  },
  itemsFlexBox: {
    alignItems: "flex-end",
    width: 187,
    top: 48,
    justifyContent: "center",
    position: "absolute",
  },
  socialIconsPosition: {
    left: 80,
    position: "absolute",
  },
  buttonsIconLayout: {
    height: 40,
    borderRadius: Border.br_9xs,
    width: 40,
  },
  textboxBorder: {
    borderColor: Color.gray,
    borderRadius: Border.br_9xs,
    borderWidth: 1,
    borderStyle: "solid",
    backgroundColor: Color.white,
  },
  items5Layout: {
    height: 51,
    width: 167,
    alignItems: "center",
    flexDirection: "row",
  },
  items6Position: {
    top: 705,
    height: 51,
    alignItems: "center",
    position: "absolute",
  },
  line1Layout: {
    maxHeight: "100%",
    maxWidth: "100%",
    left: "-0.25%",
    right: "0.25%",
    height: "0.23%",
    position: "absolute",
    overflow: "hidden",
    width: "100%",
  },
  messagesIcon: {
    width: 69,
    height: 14,
  },
  button: {
    width: 111,
    paddingVertical: Padding.p_sm,
    paddingHorizontal: Padding.p_5xl,
    justifyContent: "center",
    backgroundColor: Color.black,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 2,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowColor: "rgba(0, 0, 0, 0.05)",
    alignItems: "center",
    flexDirection: "row",
  },
  items: {
    top: 30,
    right: 8,
    width: 102,
    justifyContent: "flex-end",
    position: "absolute",
  },
  button1: {
    width: 111,
    paddingVertical: Padding.p_sm,
    paddingHorizontal: Padding.p_5xl,
    justifyContent: "center",
    backgroundColor: Color.black,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 2,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowColor: "rgba(0, 0, 0, 0.05)",
    alignItems: "center",
    flexDirection: "row",
  },
  zillIcon: {
    top: 47,
    left: 16,
    width: 58,
    height: 20,
    position: "absolute",
  },
  searchIcon: {
    width: 24,
    height: 24,
    overflow: "hidden",
  },
  labelIcon: {
    width: 50,
    height: 12,
    marginLeft: 12,
  },
  searchInput: {
    top: 33,
    left: 90,
    borderColor: Color.colorGainsboro,
    width: 181,
    height: 46,
    paddingLeft: Padding.p_xs,
    paddingTop: Padding.p_5xs,
    paddingRight: Padding.p_base,
    paddingBottom: Padding.p_5xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: Border.br_5xs,
    alignItems: "center",
    flexDirection: "row",
    position: "absolute",
    backgroundColor: Color.white,
  },
  navigation: {
    top: 35,
    right: 0,
    height: 112,
    overflow: "hidden",
    backgroundColor: Color.white,
    left: 0,
  },
  createANew: {
    top: 65,
    left: 134,
    fontSize: FontSize.size_11xl,
    width: 264,
    height: 41,
    textAlign: "left",
    position: "absolute",
  },
  topicIcon: {
    height: 15,
    width: 40,
  },
  pageIcon: {
    width: 37,
    marginTop: 24,
    height: 15,
  },
  items2: {
    right: 166,
  },
  items3: {
    right: 122,
  },
  items4: {
    right: 80,
  },
  siteNameIcon: {
    top: 61,
    left: 81,
    width: 110,
    height: 18,
    position: "absolute",
  },
  buttonsIcon1: {
    marginLeft: 8,
  },
  socialIcons: {
    top: 176,
    flexDirection: "row",
  },
  dividerStrokeIcon: {
    top: 0,
    width: 1280,
    height: 1,
  },
  navigationFooter: {
    top: 2801,
    right: 2,
    height: 264,
    overflow: "hidden",
    backgroundColor: Color.white,
    left: 0,
  },
  shopChild: {
    top: 792,
    width: 399,
    height: 60,
  },
  label: {
    fontSize: FontSize.inputFieldLabel_size,
    textTransform: "uppercase",
    display: "none",
    textAlign: "left",
  },
  textFieldData: {
    fontSize: FontSize.size_xs,
    fontFamily: FontFamily.inputFieldLabel,
    color: Color.gray,
    textAlign: "left",
    flex: 1,
  },
  textbox: {
    alignSelf: "stretch",
    padding: Padding.p_5xs,
    marginTop: 4,
    alignItems: "center",
    flexDirection: "row",
  },
  input: {
    top: 224,
    left: 84,
    width: 200,
    position: "absolute",
  },
  content: {
    top: 314,
    left: 139,
    fontSize: FontSize.size_5xl,
    width: 105,
    height: 26,
    textAlign: "left",
    position: "absolute",
  },
  shopItem: {
    top: 348,
    left: 15,
    height: 158,
    width: 352,
    position: "absolute",
  },
  uploadImages: {
    fontSize: FontSize.size_lg,
    color: Color.white,
    textAlign: "center",
    width: 141,
    fontFamily: FontFamily.inriaSerifRegular,
  },
  button2: {
    paddingVertical: Padding.p_sm,
    paddingHorizontal: Padding.p_5xl,
    justifyContent: "center",
    backgroundColor: Color.black,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 2,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowColor: "rgba(0, 0, 0, 0.05)",
  },
  items5: {
    top: 556,
    right: 115,
    justifyContent: "flex-end",
    position: "absolute",
  },
  items6: {
    right: 140,
    width: 162,
    justifyContent: "flex-end",
  },
  button3: {
    left: 23,
    width: 352,
    paddingVertical: Padding.p_sm,
    paddingHorizontal: Padding.p_5xl,
    justifyContent: "center",
    backgroundColor: Color.black,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 2,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowColor: "rgba(0, 0, 0, 0.05)",
    flexDirection: "row",
  },
  line1Stroke: {
    top: "17.25%",
    bottom: "82.51%",
  },
  line1Stroke1: {
    top: "91.43%",
    bottom: "8.33%",
  },
  shop: {
    height: 852,
    overflow: "hidden",
    width: "100%",
    flex: 1,
    backgroundColor: Color.white,
  },
});

export default Shop;
