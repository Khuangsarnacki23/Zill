import * as React from "react";
import {useRef, useMemo} from 'react';
import { StyleSheet, View, Text, Animated, PanResponder, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Color, FontSize, FontFamily } from "../Styles/GlobalStyles4";
import FigmaNAV from "./FigmaNAV";
import BottomBar from "./BottomBar";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { collection, doc, getDoc, getDocs, query } from "firebase/firestore";
import { FIREBASE_DB } from "../../FirebaseConfig";
import {useState, useEffect} from 'react';
import {PanGestureHandler, Gesture} from 'react-native-gesture-handler';
import SwipeView from 'react-native-vertical-swipe-view';
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Icon } from '@rneui/themed';


const SamplePost = ({route}) => {
  const currentIndex = 0;
    const navigation = useNavigation<NativeStackNavigationProp<any>>();    
    const[userProfile, setProfile] = useState('');
    const[count, setCount] = useState(0);
    const[first, setFirst] = useState(false);
    // Function to start the stopwatch 
    const [VALUE, setVALUE] = useState('');
    const[username , Setusername] = useState('');
  const [timestamp, SetTimestamp] = useState('');
  const[caption, setCaption] = useState('');
  const[title, setTitle] = useState('');
  const[previous, postPrevious] = useState('');
  const { ID, post } = route.params;
  const[image, setImage] = useState([]);

  const position = new Animated.ValueXY();

   const PanResponder1 = PanResponder.create({
      onStartShouldSetPanResponder: (evt, gestureState) => true,
      onPanResponderMove: (evt, gestureState) => {
        position.setValue({ x: gestureState.dx, y: gestureState.dy });
      },
      onPanResponderRelease: (evt, gestureState) => {
      }
    });

    useFocusEffect(
        React.useCallback(() => {
            getUsername(post);
          return () => {
        }
        },[route])
      );
      const Foods = [
        {id:"3",uri:image[2]},
        {id:"2",uri:image[1]},
        {id:"1",uri:image[0]},
        ]



const getUsername = async (Current: string) => {
  setImage([]);
  console.log("CURRENT IS" + Current);
  let next = false;
  let isPrevious = false;
  let count = 0;
    const docRef = doc(FIREBASE_DB, "user", ID);
    const q = query(collection(FIREBASE_DB, "posts", ID, "user_posts"));
      const CollectionSnap = await getDocs(q);
      const docSnap = await getDoc(docRef);
      setProfile(docSnap.get("ProfileImage"));
      CollectionSnap.forEach((doc) => {
        count++;
        console.log("THE COUNT IS" + count);
        console.log("SETPREVIOUS IS" + isPrevious);
        console.log("SETNEXTPOST" + next);
        if(next===true){
          console.log("NEXT IS TRUE");
                setVALUE(doc.get("downloadURL"));
                next = false;
        }
        console.log(doc.get("card").images[0]+"CARD");
        console.log(Current+ "THIS IS CURRENT");
        if(doc.get("card").images[0]===Current){
          setImage(oldArray => [...oldArray, doc.get("card").images[0]]);
          setImage(oldArray => [...oldArray, doc.get("card").images[1]]);
          setImage(oldArray => [...oldArray, doc.get("card").images[2]]);
          setImage(oldArray => [...oldArray, doc.get("card").images[3]]);
          console.log("CURRENT IS TRUE")
             isPrevious = true;
             next = true;
            SetTimestamp(doc.get("TimeStamp").toDate().toDateString());
            setCaption(doc.get("caption"));
            setTitle(doc.get("title"));
        }
        if(isPrevious===false){
          console.log("PREVIOUS IS");
          postPrevious(doc.get("downloadURL"));
        }
        // doc.data() is never undefined for query doc snapshots
      });
      
      if (docSnap.exists()) {
         Setusername(docSnap.get("Username"));
        }
        console.log("PREVIOUS" + previous );
        console.log("NEXT" + VALUE);
}  
const pan = useRef(new Animated.ValueXY()).current;
const panResponder = useMemo(
    () =>
  PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (e, gestureState) => {
        Animated.event([null, {
          dx:pan.x,
          dy: pan.y,
        }],
        )(e, gestureState);
    },
    onPanResponderRelease: (__,{dy}) => {
        console.log("RELEASED");
        console.log({dy});
        if(dy<-200){
                console.log("RAN");
                console.log(VALUE+"#$##@$@#$");
                {VALUE && getUsername(VALUE)};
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
          console.log("WALK");
          const temp = previous;
          console.log(temp + "!!!!!");
          {temp && getUsername(temp)};
          Animated.sequence([
            Animated.spring(pan, {
              velocity:25,
              toValue: {x: 0, y: 730},
              useNativeDriver: true,
              }),
              Animated.spring(pan, {
                toValue: {x: 0, y: 0},
                bounciness:16,
                useNativeDriver: true,
                }),
          ]).start();
        }
    },
  }),[previous, VALUE]
);
const run = () =>{
  Foods.map((item,i)=>{
    console.log("THIS IS FOODS" + item.uri);
  })
}
  return Foods.map((item,i)=>{
    console.log(i+"I");
    if(item.uri===undefined){

    }
    else if(currentIndex===i){
      console.log("RAN");
      console.log("THIS IS THE FIRST PHOTO" + item.uri)
      return(
        <View style={[styles.rectangleParent,{position:'absolute'}]}>
        <Animated.View {...PanResponder1.panHandlers} key = {item.id} style = {[{transform: position.getTranslateTransform()},{zIndex:100,top:28}]}>
              <Image
                style={[styles.rectangleView]}
                source={item.uri}
              />
              </Animated.View>

            </View>
      )
    }
    else{
      console.log("OTHER ITEM ID" + item.uri);
      return(
        <View style={[styles.rectangleParent,{position:'absolute'}]}>
        <Animated.View key = {item.id} style = {[{zIndex:500,top:2}]}>
              <Image
                style={[styles.rectangleView]}
                source={item.uri}
              />
              </Animated.View>
            <Animated.View
                style={{
                  transform: [{translateY: pan.y}],
                  zIndex:10,position:'absolute'}}
                {...panResponder.panHandlers}>
                <View>
                <View style = {{zIndex:100}}>
                  <TouchableOpacity>
                <Image
                style={[styles.vectorIcon,{ opacity:0.5 }]}
                contentFit="cover"
                source={require("../../assets/Vector.png")}
              />
              </TouchableOpacity>
              <TouchableOpacity onPress={run}>
                <Image
                style={[styles.vectorIcon, {left:352, opacity:0.5, transform:[{rotate:'180deg'}]}]}
                contentFit="cover"
                source={require("../../assets/Vector.png")}
              />
              </TouchableOpacity>
              </View>
              <View style={styles.frameChild} />
              <View style={[styles.frameItem]} />
              <Image
                style={[styles.frameInner, {borderRadius:500}]}
                contentFit="cover"
                source={{uri: userProfile}}
              />
              <Text style={[styles.username, styles.usernameFlexBox]}>{username}</Text>
              <Text style={[styles.timestamp, styles.usernameFlexBox]}>{timestamp}</Text>
              <Text style = {styles.title}> {title} </Text>
              <View style={styles.rectangleView} />
        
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
                source={require("../../assets/ellipsishorizontalcircle.png")}
              />
              <Text style={[styles.viewAll16, styles.captionTypo]}>
                View all 16 comments
              </Text>
              </View>
              </Animated.View>
              <BottomBar/>
            </View>
      )
    }
  }).reverse();
};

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
    left: -10,
    borderRadius: 10,
    backgroundColor: "#EDEDED",
    width: 450,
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
    backgroundColor:"#FFFFFF",
    zIndex:1
  },
  vectorIcon: {
    top:380,
    left: 5,
    width: 36,
    height: 36,
    position:'absolute',
    zIndex:50
  },
});

export default SamplePost;
