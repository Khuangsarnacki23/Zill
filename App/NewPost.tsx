import * as React from "react";
import {useState, useEffect, useRef, useMemo} from "react";
import { Image } from "expo-image";
import { StyleSheet, View, Text, TouchableOpacity, Alert, Animated, PanResponder} from "react-native";
import { Color, Border, FontSize, FontFamily } from "./Styles/GlobalStyles5";
import { TextInput } from "react-native-gesture-handler";
import { getDownloadURL, getStorage, ref, uploadBytes} from "firebase/storage";
import { doc, serverTimestamp, addDoc, collection, getDoc } from "firebase/firestore";
import { FIREBASE_DB } from "../FirebaseConfig";
import CardTemplate from "./Components/card";
import { getAuth } from "firebase/auth";
import BottomBar from "./UI/BottomBar";
import * as ImagePicker from 'expo-image-picker';
import { createIconSetFromFontello } from "react-native-vector-icons";
const CreateScreen = () => {
  const storage = getStorage();
  const auth = getAuth();
  const user = auth.currentUser;
  const[photo, setPhoto] = useState([]);
  const[photo1, setPhoto1] = useState([]);
  const[photo2, setPhoto2] = useState([]);
  const[photo3, setPhoto3] = useState([]);
  const[photo4, setPhoto4] = useState([]);
  const[image, setImage] = useState([]);
  const[image1, setImage1] = useState([]);
  const[image2, setImage2] = useState([]);
  const[image3, setImage3] = useState([]);
  const[image4, setImage4] = useState([]);
  const[steps, setSteps] = useState('');
  const[steps1, setSteps1] = useState('');
  const[steps2, setSteps2] = useState('');
  const[steps3, setSteps3] = useState('');
  const[steps4, setSteps4] = useState('');
  const[title, setTitle] = useState('');
  const[desc, setDesc] = useState('');
  const[front, setFront] = useState(false);
  const[back, setBack] = useState(false);
  const[card, setCard] = useState(0);
  const[seen, setSeen] = useState(false);
  const[max, setMax] = useState(-1);




  useEffect(() => {
    console.log("EFFECT WORKED");
  if(max>card){
    setSeen(true);
  }
  if(max<=card){
    setSeen(false);
  }
},[max, card])

  const authenticate = () =>
    Alert.alert('Alert Title', 'My Alert Msg', [
      {
        text: photo[1],
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: 'OK', onPress: publish},
    ]);



    const publish = async () => {
      setPhoto([]);
      setPhoto1([]);
      setPhoto2([]);
      setPhoto3([]);
      setPhoto4([]);
      for(var i = 0; i<image.length; i++){
        console.log(i);
          const response = await fetch(image[i]);
          const BLOB = await response.blob();
          const random  = Math.random().toString(36);
          const storageRef = ref(storage, `post/${user.uid}/1/${random}`);
          console.log("FIRST");
            await uploadBytes(storageRef, BLOB).then((snapshot) => {
            console.log('Uploaded a blob or file!');
             getDownloadURL(storageRef).then((URL)=>{
              console.log(URL + "###");
              setPhoto(oldArray => [...oldArray, URL]);
            })
          });
        }
        for(var i = 0; i<image1.length; i++){
          console.log(i);
            const response = await fetch(image1[i]);
            const BLOB = await response.blob();
            const random  = Math.random().toString(36);
            const storageRef = ref(storage, `post/${user.uid}/2/${random}`);
            console.log("FIRST");
              uploadBytes(storageRef, BLOB).then((snapshot) => {
              console.log('Uploaded a blob or file!');
               getDownloadURL(storageRef).then((URL)=>{
                console.log(URL + "###");
                setPhoto1(oldArray => [...oldArray, URL]);
              })
            });
          }
          for(var i = 0; i<image2.length; i++){
            console.log(i);
              const response = await fetch(image2[i]);
              const BLOB = await response.blob();
              const random  = Math.random().toString(36);
              const storageRef = ref(storage, `post/${user.uid}/3/${random}`);
              console.log("FIRST");
                uploadBytes(storageRef, BLOB).then((snapshot) => {
                console.log('Uploaded a blob or file!');
                 getDownloadURL(storageRef).then((URL)=>{
                  console.log(URL + "###");
                  setPhoto2(oldArray => [...oldArray, URL]);
                })
              });
            }
            for(var i = 0; i<image3.length; i++){
              console.log(i);
                const response = await fetch(image3[i]);
                const BLOB = await response.blob();
                const random  = Math.random().toString(36);
                const storageRef = ref(storage, `post/${user.uid}/4/${random}`);
                console.log("FIRST");
                  uploadBytes(storageRef, BLOB).then((snapshot) => {
                  console.log('Uploaded a blob or file!');
                   getDownloadURL(storageRef).then((URL)=>{
                    console.log(URL + "###");
                    setPhoto3(oldArray => [...oldArray, URL]);
                  })
                });
              }
              for(var i = 0; i<image4.length; i++){
                console.log(i);
                  const response = await fetch(image4[i]);
                  const BLOB = await response.blob();
                  const random  = Math.random().toString(36);
                  const storageRef = ref(storage, `post/${user.uid}/5/${random}`);
                  console.log("FIRST");
                    uploadBytes(storageRef, BLOB).then((snapshot) => {
                    console.log('Uploaded a blob or file!');
                     getDownloadURL(storageRef).then((URL)=>{
                      console.log(URL + "###");
                      setPhoto4(oldArray => [...oldArray, URL]);
                    })
                  });
                }
    }

    useEffect(()=> {
      
      if(photo.length>=image.length&&photo1.length>=image1.length&&photo2.length>=image2.length&&photo3.length>=image3.length&&photo4.length>=image4.length&&!(photo.length===0&&photo1.length===0&&photo2.length===0&&photo3.length===0&&photo4.length===0)){
        console.log(photo.length +"PHOTO LENGTH");
        console.log(image.length + "IMAGE LENGTH");  
        uploadToDatabase();
      }
    },[photo,photo1,photo2,photo3,photo4])
    const uploadToDatabase = async() => {
    console.log(photo);
    const updated_at_timestamp = serverTimestamp();
    const messageRef = collection(FIREBASE_DB, "posts", user.uid, "user_posts");
    const docRef = doc(FIREBASE_DB, "user", user.uid);
    const docSnap = await getDoc(docRef);
    addDoc(messageRef,{TimeStamp: updated_at_timestamp, title: title, 
      description:desc,
      card: {images:photo,description:steps }, 
      card1: {images:photo1,description:steps1 },
      card2: {images:photo2,description:steps2 },
      card3: {images:photo3,description:steps3 },
      card4: {images:photo4,description:steps4 },
      Username: docSnap.get("Username")});
  }
  const pickImage = async () => {
    console.log("ELSE");
    
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0,
    });
    console.log("IF");
    if(image.length>3){
      Alert.alert("Maximum of 4 images per step");
    }
    else{
      console.log(result.assets[0].uri);
    if (!result.canceled) {
      setImage(oldArray => [...oldArray, result.assets[0].uri]);
    } 
  }

  };

  const pickImage1 = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0,
    });
    if(image.length>3){
      Alert.alert("Maximum of 4 images per step");
    }
    else{
    if (!result.canceled) {
      setImage1(oldArray => [...oldArray, result.assets[0].uri]);
    } 
  }
  };
  const pickImage2 = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0,
    });
    if(image.length>3){
      Alert.alert("Maximum of 4 images per step");
    }
    else{
    if (!result.canceled) {
      setImage2(oldArray => [...oldArray, result.assets[0].uri]);
    } 
  }
  };
  const pickImage3 = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0,
    });
    if(image.length>3){
      Alert.alert("Maximum of 4 images per step");
    }
    else{
    if (!result.canceled) {
      console.log(result.assets[0].uri);
      setImage3(oldArray => [...oldArray, result.assets[0].uri]);
    } 
  }
  };
  const pickImage4 = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0,
    });
    if(image.length>3){
      Alert.alert("Maximum of 4 images per step");
    }
    else{
    if (!result.canceled) {
      setImage4(oldArray => [...oldArray, result.assets[0].uri]);
    } 
  }
  };
  const pan = useRef(new Animated.ValueXY()).current;
    const panResponder = useMemo(
      () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: (__,{dy}) => {
          },
      }),[front, back]
    )
    const pan1 = useRef(new Animated.Value(0));
    const panResponder1 = useMemo(
      () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: () => {
          },
      }),[]
    )
    const pan2 = useRef(new Animated.Value(0));
    const panResponder2 = useMemo(
      () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: () => {
          },
      }),[]
    )
    const pan3 = useRef(new Animated.Value(0));
    const panResponder3 = useMemo(
      () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: () => {
          },
      }),[]
    )   
    const pan4 = useRef(new Animated.Value(0));
    const panResponder4= useMemo(
      () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: () => {
          },
      }),[]
    )
const ForwardButton = () => {
 if(card===0){
  Animated.spring(pan1.current, {
    toValue: -500,
    velocity:25,
    useNativeDriver:true,
    }).start()
    setCard(1);
    setMax(Math.max(1,max));
 }
 else if(card===1){
  Animated.spring(pan2.current, {
    toValue: -500,
    velocity:25,
    useNativeDriver:true,
    }).start()
    setCard(2);
    setMax(Math.max(2,max));
 }
 else if(card===2){
  Animated.spring(pan3.current, {
    toValue: -500,
    velocity:25,
    useNativeDriver:true,
    }).start()
    setCard(3);
    setMax(Math.max(3,max));
  }
 else if(card===3){
  Animated.spring(pan4.current, {
    toValue: -500,
    velocity:25,
    useNativeDriver:true,
    }).start()
    setCard(4);
    setMax(Math.max(4,max));
  }

    /*
  Animated.spring(pan, {
    toValue: {x: 0, y: -730},
    velocity:25,
    useNativeDriver:true,
    }).start()
    */
}


const BackButton = () => {
  if(card===0){

  }
  else if(card===1){
    Animated.spring(pan1.current, {
      toValue: -1000,
      velocity:25,
      useNativeDriver:true,
      }).start()
      setCard(0);
  }
  else if(card===2){
    Animated.spring(pan2.current, {
      toValue: -1000,
      velocity:25,
      useNativeDriver:true,
      }).start()
      setCard(1);
  }
  else if(card===3){
    Animated.spring(pan3.current, {
      toValue: -1000,
      velocity:25,
      useNativeDriver:true,
      }).start()
      setCard(2);
  }
  else if(card===4){
    Animated.spring(pan4.current, {
      toValue: -1000,
      velocity:25,
      useNativeDriver:true,
      }).start()
      setCard(3);
  }


  /*
  Animated.spring(pan, {
    toValue: {x: 0, y: -900},
    velocity:25,
    useNativeDriver:true,
    }).start()
    */
}

  useEffect(() => {
    console.log(image);
  },[image])


  return (
    <View style = {{}}>
    <View style={[styles.shop, styles.shopBg, {position:'absolute', zIndex:2}]}>
      <View style={[styles.navigationFooter, styles.shopBg]}>
        <View style={[styles.items, styles.itemsFlexBox]}>
        </View>
        <View style={[styles.items1, styles.itemsFlexBox]}>
        </View>
        <View style={[styles.items2, styles.itemsFlexBox]}>
        </View>
        <View style={[styles.socialIcons ]}>
        </View>
      </View>
      <View style={styles.items3} />
      <Image
        style={[styles.shopChild, styles.shopChildPosition1]}
        contentFit="cover"
        source={require("../assets/rectangle-1.png")}
      />
      <View style={styles.shopItem} />
      <Text style={[styles.submitPost, styles.postFlexBox]}>Submit Post</Text>
      <TouchableOpacity onPress = {authenticate}>
      <Text style={[styles.done, styles.doneTypo]}>Done</Text>
      </TouchableOpacity>
      <TextInput style={[styles.postTitle, styles.postFlexBox]}  placeholder = "Post Title" autoCapitalize = "none"
            onChangeText = {(text) => setTitle(text)}/>
      <TextInput style={[styles.typeDescription, styles.uploadPhotosTypo]} placeholder = "Type Description..." autoCapitalize = "none"
            onChangeText = {(text) => setDesc(text)} multiline numberOfLines={6}/>
      <Animated.View style = {{position:'absolute', left:500,zIndex:2,transform: [{translateX: pan1.current}]}} {...panResponder1.panHandlers}>
                          <View style = {{zIndex:10}}>
                <View style={[styles.shopInner, styles.shopShadowBox]} />
                  <Text style={[styles.page1Of, styles.postFlexBox]}>Page 1 of 1</Text>
                <Text style={[styles.uploadPhotos, styles.uploadPhotosTypo]}>
                  Upload Photos
                    </Text>
                {image1[0] && <Image style={[styles.rectangleView, styles.shopChildShadowBox]} source = {{uri:image1[0]}} />}
                {image1[1] && <Image style={[styles.shopChild1, styles.shopChildPosition]} source = {{uri:image1[1]}}/>}
                {image1[2] && <Image style={[styles.shopChild2, styles.shopChildShadowBox]} source = {{uri:image1[2]}}/>}
                  {image1[3] &&<Image style={[styles.shopChild3, styles.shopChildShadowBox]} source = {{uri:image1[3]}} />}
                  <Text style={[styles.addYourRecipe, styles.doneTypo, {position:'absolute'}]}>
                        Add your recipe steps here
                    </Text>
                <TextInput style={[styles.shopChild4, {position:'absolute'}]} multiline={true} onChangeText = {(text) => setSteps(text)} />
                  <View style = {{height: 45, width:200, backgroundColor:"black", borderRadius:5, top: 500, left:95, position:'absolute'}}>
                  <TouchableOpacity onPress ={pickImage1}>
                    <Text style = {{color:'white',textAlign:'center', justifyContent:'center', top:12, fontFamily:"InriaSerif-Bold", fontSize:16}}>
                    UPLOAD IMAGES
                  </Text>
                  </TouchableOpacity>
                  </View>
                  </View>
              </Animated.View>
              <Animated.View style = {{position:'absolute', left:500,zIndex:3,transform: [{translateX: pan2.current}]}} {...panResponder2.panHandlers}>
              <View style = {{zIndex:10}}>
        <View style={[styles.shopInner, styles.shopShadowBox]} />
        <Text style={[styles.page1Of, styles.postFlexBox]}>Page 1 of 1</Text>
        <Text style={[styles.uploadPhotos, styles.uploadPhotosTypo]}>
          Upload Photos
        </Text>
        {image2[0] && <Image style={[styles.rectangleView, styles.shopChildShadowBox]} source = {{uri:image2[0]}} />}
        {image2[1] && <Image style={[styles.shopChild1, styles.shopChildPosition]} source = {{uri:image2[1]}}/>}
        {image2[2] && <Image style={[styles.shopChild2, styles.shopChildShadowBox]} source = {{uri:image2[2]}}/>}
        {image2[3] &&<Image style={[styles.shopChild3, styles.shopChildShadowBox]} source = {{uri:image2[3]}} />}
        <Text style={[styles.addYourRecipe, styles.doneTypo, {position:'absolute'}]}>
          Add your recipe steps here
        </Text>
        <TextInput style={[styles.shopChild4, {position:'absolute'}]} multiline={true} onChangeText = {(text) => setSteps1(text)} />
        <View style = {{height: 45, width:200, backgroundColor:"black", borderRadius:5, top: 500, left:95, position:'absolute'}}>
          <TouchableOpacity onPress = {pickImage2}>
          <Text style = {{color:'white',textAlign:'center', justifyContent:'center', top:12, fontFamily:"InriaSerif-Bold", fontSize:16}}>
            UPLOAD IMAGES
          </Text>
          </TouchableOpacity>
        </View>
        </View>
      </Animated.View>
      <Animated.View style = {{position:'absolute', left:500,zIndex:4,transform: [{translateX: pan3.current}]}} {...panResponder3.panHandlers}>
              <View style = {{zIndex:10}}>
        <View style={[styles.shopInner, styles.shopShadowBox]} />
        <Text style={[styles.page1Of, styles.postFlexBox]}>Page 1 of 1</Text>
        <Text style={[styles.uploadPhotos, styles.uploadPhotosTypo]}>
          Upload Photos
        </Text>
        {image3[0] && <Image style={[styles.rectangleView, styles.shopChildShadowBox]} source = {{uri:image3[0]}} />}
        {image3[1] && <Image style={[styles.shopChild1, styles.shopChildPosition]} source = {{uri:image3[1]}}/>}
        {image3[2] && <Image style={[styles.shopChild2, styles.shopChildShadowBox]} source = {{uri:image3[2]}}/>}
        {image3[3] &&<Image style={[styles.shopChild3, styles.shopChildShadowBox]} source = {{uri:image3[3]}} />}
        <Text style={[styles.addYourRecipe, styles.doneTypo, {position:'absolute'}]}>
          Add your recipe steps here
        </Text>
        <TextInput style={[styles.shopChild4, {position:'absolute'}]} multiline={true} onChangeText = {(text) => setSteps2(text)} />
        <View style = {{height: 45, width:200, backgroundColor:"black", borderRadius:5, top: 500, left:95, position:'absolute'}}>
          <TouchableOpacity onPress = {pickImage3}>
          <Text style = {{color:'white',textAlign:'center', justifyContent:'center', top:12, fontFamily:"InriaSerif-Bold", fontSize:16}}>
            UPLOAD IMAGES
          </Text>
          </TouchableOpacity>
        </View>
        </View>
      </Animated.View>
      <Animated.View style = {{position:'absolute', left:500,zIndex:5,transform: [{translateX: pan4.current}]}} {...panResponder4.panHandlers}>
              <View style = {{zIndex:10}}>
        <View style={[styles.shopInner, styles.shopShadowBox]} />
        <Text style={[styles.page1Of, styles.postFlexBox]}>Page 1 of 1</Text>
        <Text style={[styles.uploadPhotos, styles.uploadPhotosTypo]}>
          Upload Photos
        </Text>
        {image4[0] && <Image style={[styles.rectangleView, styles.shopChildShadowBox]} source = {{uri:image4[0]}} />}
        {image4[1] && <Image style={[styles.shopChild1, styles.shopChildPosition]} source = {{uri:image4[1]}}/>}
        {image4[2] && <Image style={[styles.shopChild2, styles.shopChildShadowBox]} source = {{uri:image4[2]}}/>}
        {image4[3] &&<Image style={[styles.shopChild3, styles.shopChildShadowBox]} source = {{uri:image4[3]}} />}
        <Text style={[styles.addYourRecipe, styles.doneTypo, {position:'absolute'}]}>
          Add your recipe steps here
        </Text>
        <TextInput style={[styles.shopChild4, {position:'absolute'}]} multiline={true} onChangeText = {(text) => setSteps3(text)}/>
        <View style = {{height: 45, width:200, backgroundColor:"black", borderRadius:5, top: 500, left:95, position:'absolute'}}>
          <TouchableOpacity onPress = {pickImage4}>
          <Text style = {{color:'white',textAlign:'center', justifyContent:'center', top:12, fontFamily:"InriaSerif-Bold", fontSize:16}}>
            UPLOAD IMAGES
          </Text>
          </TouchableOpacity>
        </View>
        </View>
      </Animated.View>
      <Animated.View style = {{position:'absolute',zIndex:1,transform: [{translateY: pan.y}]}} {...panResponder.panHandlers}>
      <View style={[styles.shopInner, styles.shopShadowBox]} />
      <Text style={[styles.page1Of, styles.postFlexBox]}>Page 1 of 1</Text>
      <Text style={[styles.uploadPhotos, styles.uploadPhotosTypo]}>
        Upload Photos
      </Text>
      {image[0] && <Image style={[styles.rectangleView, styles.shopChildShadowBox]} source = {{uri:image[0]}} />}
      {image[1] && <Image style={[styles.shopChild1, styles.shopChildPosition]} source = {{uri:image[1]}}/>}
     {image[2] && <Image style={[styles.shopChild2, styles.shopChildShadowBox]} source = {{uri:image[2]}}/>}
      {image[3] &&<Image style={[styles.shopChild3, styles.shopChildShadowBox]} source = {{uri:image[3]}} />}
      <Text style={[styles.addYourRecipe, styles.doneTypo]}>
        Add your recipe steps here
      </Text>
      <TextInput style={[styles.shopChild4]} multiline={true} onChangeText = {(text) => setSteps4(text)} />
      <View style = {{height: 45, width:200, backgroundColor:"black", borderRadius:5, top: 495, left:100}}>
        <TouchableOpacity onPress = {pickImage}>
        <Text style = {{color:'white',textAlign:'center', justifyContent:'center', top:12, fontFamily:"InriaSerif-Bold", fontSize:16}}>
          UPLOAD IMAGES
        </Text>
        </TouchableOpacity>
      </View>
      </Animated.View>
      <View style = {{position:'absolute', zIndex:20}}>
      <TouchableOpacity onPress = {BackButton}>
        <Image
        style={[styles.vectorIcon]}
        contentFit="cover"
        source={require("../assets/Vector.png")}
      />
      </TouchableOpacity>
      {seen &&<TouchableOpacity onPress = {ForwardButton}>
        <Image
        style={[styles.vectorIcon, {left:342, transform:[{rotate:'180deg'}]}]}
        contentFit="cover"
        source={require("../assets/Vector.png")}
      />
      </TouchableOpacity>
}
{(!seen) &&    <TouchableOpacity onPress = {ForwardButton}>
        <Image
          style={[styles.vectorIcon1]}
          contentFit="cover"
          source={require("../assets/Vector1.png")}
        />
        </TouchableOpacity>
}
        </View>
      <View style={[styles.shopChild5, styles.shopShadowBox]} />
      <TextInput style={[styles.shopChild6, styles.shopChildPosition]} />
      <View style={[styles.addCircleSharp]}>
        <Text style={[styles.addTag, styles.postFlexBox]}>Add Tag</Text>
      </View>
    <BottomBar/>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shopBg: {
    backgroundColor: Color.colorWhite,
    overflow: "hidden",
  },
  itemsFlexBox: {
    justifyContent: "center",
    alignItems: "flex-end",
    width: 187,
    top: 48,
    position: "absolute",
  },
  buttonsIconLayout: {
    height: 40,
    borderRadius: Border.br_9xs,
    width: 40,
  },
  shopChildPosition1: {
    top: 0,
    position: "absolute",
  },
  shopShadowBox: {
    left: 37,
    width: 323,
    borderWidth: 1,
    borderColor: Color.colorWhitesmoke,
    borderStyle: "solid",
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 4,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    position: "absolute",
    backgroundColor: Color.colorWhite,
  },
  postFlexBox: {
    textAlign: "center",
    position: "absolute",
  },
  doneTypo: {
    fontSize: FontSize.size_base,
    textAlign: "center",
    fontFamily: FontFamily.robotoMedium,
    fontWeight: "500",
    position: "absolute",
  },
  uploadPhotosTypo: {
    width: 300,
    fontSize: FontSize.size_base,
    textAlign: "left",
    fontFamily: FontFamily.robotoMedium,
    fontWeight: "500",
    position: "absolute",
  },
  iconLayout: {
    position: "absolute",
  },
  shopChildShadowBox: {
    height: 62,
    width: 63,
    borderColor: Color.colorGainsboro_100,
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_11xs,
    elevation: 2,
    shadowRadius: 2,
    shadowOpacity: 1,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowColor: "rgba(0, 0, 0, 0.25)",
  },
  shopChildPosition: {
    left: 130,
    borderWidth: 1,
    borderStyle: "solid",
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
  items: {
    right: 166,
  },
  items1: {
    right: 122,
  },
  items2: {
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
    left: 80,
    position: "absolute",
  },
  dividerStrokeIcon: {
    width: 1280,
    height: 1,
    left: 80,
  },
  navigationFooter: {
    top: 2801,
    right: 2,
    left: 0,
    height: 264,
    position: "absolute",
    overflow: "hidden",
  },
  items3: {
    top: 705,
    right: 140,
    width: 162,
    height: 51,
    justifyContent: "flex-end",
    alignItems: "center",
    position: "absolute",
  },
  shopChild: {
    left: -23,
    borderRadius: 16,
    width: 491,
    height: 148,
  },
  shopItem: {
    top: 118,
    height: 197,
    width: 323,
    borderColor: Color.colorWhitesmoke,
    borderRadius: Border.br_5xs,
    shadowOpacity: 1,
    elevation: 4,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowColor: "rgba(0, 0, 0, 0.25)",
    borderWidth: 1,
    borderStyle: "solid",
    left: 38,
    position: "absolute",
    backgroundColor: Color.colorWhite,
  },
  shopInner: {
    top: 335,
    height: 316,
  },
  submitPost: {
    top: 70,
    left: 144,
    fontSize: 20,
    color: Color.colorWhite,
    fontFamily: FontFamily.robotoMedium,
    fontWeight: "500",
    textAlign: "center",
  },
  done: {
    top: 70,
    left: 330,
    color: Color.colorWhite,
  },
  postTitle: {
    top: 137,
    fontSize: 21,
    fontWeight: "600",
    fontFamily: FontFamily.robotoBold,
    color: "#545454",
    left: 58,
  },
  typeDescription: {
    top: 205,
    color: "#cacaca",
    height: 110,
    left: 45,
    width: 300,
  },
  lineIcon: {
    top: 291,
    width: 270,
    left: 58,
  },
  page1Of: {
    top: 622,
    fontSize: 13,
    color: "#b2b2b2",
    left: 286,
    fontFamily: FontFamily.robotoMedium,
    fontWeight: "500",
    textAlign: "center",
  },
  vectorIcon: {
    top: 500,
    left: 19,
    width: 36,
    height: 36,
    position:'absolute'
  },
  rectangleIcon: {
    top: 504,
    left: 136,
    borderRadius: 6,
    width: 128,
    height: 33,
    position: "absolute",
  },
  uploadPhotos: {
    top: 510,
    left: 115,
    height: 28,
    color: Color.colorWhite,
  },
  rectangleView: {
    left: 51,
    top: 545,
    width: 63,
    borderColor: Color.colorGainsboro_100,
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_11xs,
    elevation: 2,
    shadowRadius: 2,
    borderWidth: 1,
    borderStyle: "solid",
    position: "absolute",
  },
  shopChild1: {
    top: 546,
    height: 62,
    width: 63,
    borderColor: Color.colorGainsboro_100,
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_11xs,
    elevation: 2,
    shadowRadius: 2,
    shadowOpacity: 1,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowColor: "rgba(0, 0, 0, 0.25)",
  },
  shopChild2: {
    left: 207,
    top: 545,
    width: 63,
    borderColor: Color.colorGainsboro_100,
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_11xs,
    elevation: 2,
    shadowRadius: 2,
    borderWidth: 1,
    borderStyle: "solid",
    position: "absolute",
  },
  shopChild3: {
    top: 545,
    width: 63,
    borderColor: Color.colorGainsboro_100,
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_11xs,
    elevation: 2,
    shadowRadius: 2,
    borderWidth: 1,
    borderStyle: "solid",
    position: "absolute",
    left: 286,
  },
  addYourRecipe: {
    top: 348,
    left: 66,
    color: "#626262",
  },
  shopChild4: {
    top: 375,
    left: 63,
    borderColor: "#dadada",
    width: 271,
    height: 116,
    borderWidth: 1,
    borderStyle: "solid",
    position: "absolute",
    backgroundColor: Color.colorWhite,
  },
  shopChild5: {
    top: 666,
    height: 89,
  },
  shopChild6: {
    top: 677,
    borderColor: "#c4c4c4",
    width: 216,
    height: 34,
    borderRadius: Border.br_9xs,
    left: 130,
    backgroundColor: Color.colorWhite,
  },
  addTag: {
    top: 487,
    left: -342,
    fontSize: 18,
    color: "#5e5e5e",
    fontFamily: FontFamily.robotoMedium,
    fontWeight: "500",
    textAlign: "center",
  },
  vectorIcon1: {
    top: 500,
    left: 342,
    width: 36,
    height: 35,
    position: "absolute",
  },
  addCircleSharp: {
    marginLeft: 193.5,
    top: 195,
    left: "50%",
    width: 347,
    height: 576,
    position: "absolute",
  },
  shop: {
    flex: 1,
    width: "100%",
    height: 852,
    overflow: "hidden",
  },
});

export default CreateScreen;
