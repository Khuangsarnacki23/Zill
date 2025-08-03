import {Text, View, Button, StyleSheet, Animated, PanResponder} from 'react-native'
import { Image } from "expo-image";

import React, { useMemo } from 'react'
import { FIREBASE_AUTH } from '../FirebaseConfig'
import NavBar from './UI/NavBar'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Color, FontFamily, FontSize, Border } from "./Styles/GlobalStyles3";
import Message from './Messages'
import { NavigationContainer } from '@react-navigation/native';
import FigmaNAV from './UI/FigmaNAV';
import CreatePost from './CreatePost';
import BottomBar from './UI/BottomBar';
import {useRef} from 'react';
import { collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {useState, useEffect} from 'react';
import { FIREBASE_DB } from "./../FirebaseConfig";
import { getAuth } from "firebase/auth";
import { Icon } from '@rneui/themed';

function sortFunction(a, b) {
  if (a[0] === b[0]) {
      return 0;
  }
  else {
      return (a[0] < b[0]) ? 1: -1;
  }
} 
const MainScreen = ({route}) => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();    
    const auth = getAuth();
    const user = auth.currentUser;
    const ID = user.uid; 
    const { post } = route.params;
    const [nextPost, setNextPost] = useState(false);
    const [VALUE, setVALUE] = useState(null);
    const[Following , setFollowing] = useState([]);
const[profileImage, setProfile] = useState('');
const [timestamp, SetTimestamp] = useState('');
const[caption, setCaption] = useState('');
const[Username, setUsername] = useState('');
const[image, setImage] = useState('');
const[previous, setPrevious] = useState('');
const[title, setTitle] = useState('');
const[change, setChange] = useState(0);
    // Function to start the stopwatch     
    useFocusEffect(
        React.useCallback(() => {
          getUsername(ID,post);
          return () => {
        }
        },[route])
      );


const getUsername = async (ID: string, input:string) => {
    let arr: any[][] = [];
    const docRef = doc(FIREBASE_DB, "user", ID);
      const docSnap = await getDoc(docRef);
        setProfile(docSnap.get("ProfileImage"));
         setFollowing(docSnap.get("userFollowing"));
         const follow = docSnap.get("userFollowing");
         let count = 0;
        for(let i = 0; i<follow.length; i++){
        const q = query(collection(FIREBASE_DB, "posts", follow[i], "user_posts"));
        const CollectionSnap = await getDocs(q);
        CollectionSnap.forEach((doc) => {
            if(doc.exists){
              arr[count] = [doc.get("TimeStamp").toDate().getTime(), doc];
              count++;
            }
          });
        }
        arr.sort(sortFunction);
        console.log(input);
        if(input==="null"){
        const document = arr[0][1];
        SetTimestamp(document.get("TimeStamp").toDate().toDateString());
        setCaption(document.get("caption"));
        setTitle(document.get("title"));
        if(arr.length>1){
        setVALUE(arr[1][1].id);
        }      
        setImage(document.get("downloadURL"));
        setUsername(document.get("Username"));
        }
        else{
          for(let v = 0; v<arr.length; v++){
              if(input===arr[v][1].id){
              SetTimestamp(arr[v][1].get("TimeStamp").toDate().toDateString());
              setCaption(arr[v][1].get("caption"));
              setTitle(arr[v][1].get("title"));
              if(v+1<arr.length){
              setVALUE(arr[v+1][1].id);
              }
              setImage(arr[v][1].get("downloadURL"));
              setUsername(arr[v][1].get("Username"));
              if(v-1>-1){
              setPrevious(arr[v-1][1].id);
              }
            }
          }
        }
       
}
    const pan = useRef(new Animated.ValueXY()).current;
    const panResponder = useMemo(
      () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: Animated.event([null, {dx: pan.x, dy: pan.y}]),
        onPanResponderRelease: (__,{dy}) => {
            if(dy<-200){
              const temp = VALUE;
              {temp && getUsername(ID, temp)};
              Animated.sequence([
                Animated.spring(pan, {
                  toValue: {x: 0, y: -730},
                  velocity:25,
                  useNativeDriver: true,
                  }),
                  Animated.spring(pan, {
                    toValue: {x: 0, y: 0},
                    bounciness:16,
                    useNativeDriver: true,
                    }),
              ]).start();
              
                    
            }
            if(dy>200){
              console.log(dy);
              {previous && getUsername(ID, previous)};
              Animated.sequence([
                Animated.spring(pan, {
                  toValue: {x: 0, y: 730},
                  velocity:25,
                  useNativeDriver: true,
                  }),
                  Animated.spring(pan, {
                    toValue: {x: 0, y: 0},
                    bounciness:16,
                    useNativeDriver: true,
                    }),
              ]).start();
            }
            if(-200<dy && dy<200){
              console.log("SHOULDNT HAPPEN")
            Animated.spring(pan, {
              toValue: {x: 0, y: 0},
              useNativeDriver: true,
              }).start();
            }
          },
      }),[VALUE, previous]
    )

    useEffect(() =>{
      console.log("EFFECT WORKED");
      Animated.spring(pan,{
        toValue: {x:0, y: 0},
        useNativeDriver: true,
      }).start();
    },[])
return(
    <View style = {{backgroundColor:"#FFFFFF", flex:1}}>
        <View style = {styles.rectangleParent}>
        <FigmaNAV/>
        <Animated.View
        style={[
          styles.transformOriginView,
          {
            transform: [{translateY: pan.y}, {translateX: pan.x},],
          },
        {top:40}]}
        {...panResponder.panHandlers}>
        <View>
      <View style={styles.frameChild} />
      <View style={[styles.frameItem]} />
      <Image
        style={[styles.frameInner,{borderRadius:50}]}
        contentFit="cover"
        source={{uri:profileImage}}
      />
      <Text style={[styles.username, styles.usernameFlexBox]}>{Username}</Text>
      <Text style={[styles.timestamp, styles.usernameFlexBox]}>{timestamp}</Text>
      <Text style = {styles.title}> {title} </Text>
      <View style={styles.rectangleView} />
      <Image
        style={styles.rectangleView}
        source = {{uri:image}}
      />
      <View style = {styles.likedContainer}>
      <Icon name="heart-outline" type = "ionicon" size = {36}/>
      </View>
      <View style = {styles.comment}>
      <Icon type = "ionicon" name="chatbubble-outline" size = {31}/>
      </View>
      <View style = {styles.saved}>
      <Icon name="bookmark-outline" type = "ionicon" size = {35}/>
      </View>
      <Text style={[styles.caption, styles.captionTypo]}>{caption}</Text>
      <Text style={[styles.likedByTemplateContainer, styles.usernameFlexBox]}>
        <Text style={styles.likedBy}>{`Liked by `}</Text>
        <Text style={styles.template}>{`TEMPLATE `}</Text>
        <Text style={styles.likedBy}>and</Text>
        <Text style={styles.template}> EXAMPLE</Text>
      </Text>
      <Image
        style={styles.ellipsisHorizontalCircleIcon}
        contentFit="cover"
        source={require("./../assets/ellipsishorizontalcircle.png")}
      />
      <Text style={[styles.viewAll16, styles.captionTypo]}>
        View all 16 comments
      </Text>
      </View>
      </Animated.View>
        <BottomBar/>
        </View>
    </View>


)}
const styles = StyleSheet.create({
  usernameFlexBox: {
    textAlign: "left",
    color: Color.colorBlack,
    position: "absolute",
  },
  captionTypo: {
    width: 291,
    fontSize: FontSize.size_sm,
    left: 47,
    textAlign: "left",
    fontFamily: FontFamily.inriaSerifRegular,
    position: "absolute",
  },
  frameChild: {
    top: 250,
    left: 0,
    width: 393,
    backgroundColor: "#FFFFFF",
    position: "absolute",
    borderColor:'black',
    height: 500,
  },
  frameItem: {
    top: 110,
    left: 13,
    borderRadius: 10,
    backgroundColor: "#EDEDED",
    width: 361,
    height: 566,
    position: "absolute",
  },
  frameInner: {
    left: 52,
    width: 49,
    height: 49,
    top: 125,
    position: "absolute",
  },
  username: {
    fontSize: 22,
    width: 212,
    height: 28,
    fontFamily: FontFamily.inriaSerifRegular,
    left: 112,
    textAlign: "left",
    top: 126,
  },
  timestamp: {
    top: 152,
    fontSize: 10,
    lineHeight: 20,
    width: 121,
    height: 25,
    fontFamily: FontFamily.inriaSerifRegular,
    left: 112,
    textAlign: "left",
  },
  rectangleView: {
    top: 214,
    borderRadius: 5,
    width: 300,
    height: 350,
    left: 47,
    backgroundColor: Color.colorGainsboro,
    position: "absolute",
  },
  caption: {
    top: 616,
    height: 38,
    color: Color.colorBlack,
    width: 291,
    fontSize: FontSize.size_sm,
  },
  likedBy: {
    fontFamily: FontFamily.inriaSerifRegular,
  },
  title: {
    textAlign: 'center',
    fontFamily: FontFamily.inriaSerifRegular,
    fontSize: 18,
    top: 180,
    left: 65,
    width: 250,
    height: 30,
  },
  template: {
    fontWeight: "700",
    fontFamily: FontFamily.inriaSerifBold,
  },
  likedByTemplateContainer: {
    top: 580,
    left: 90,
    fontSize: 11,
    width: 0,
    height: 17,
  },
  likedContainer:{
    top: 540,
    left: 50,
    width: 35,
    height: 35,
  },
  comment:{
    top: 506,
    left: 100,
    width: 35,
    height: 35,
  },
  saved:{
    top: 472,
    left: 295,
    width: 35,
    height: 35,
  },
  ellipsisHorizontalCircleIcon: {
    height: "4.11%",
    width: "8.91%",
    top: 135,
    bottom: "78.29%",
    left: 310,
    maxWidth: "100%",
    overflow: "hidden",
    maxHeight: "100%",
    position: "absolute",
  },
  viewAll16: {
    top: 640,
    color: "#717171",
    height: 23,
  },
  rectangleParent: {
    width: "100%",
    height: 850,
    backgroundColor:"#FFFFFF"
  },
});
export default MainScreen;
