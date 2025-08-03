import {Animated, View, StyleSheet, Text, TouchableOpacity, TextInput,PanResponder, Alert} from 'react-native';
import { Color, Border, FontSize, FontFamily } from "../Styles/GlobalStyles5";
import {useRef, useMemo, useState} from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Image } from "expo-image";
import * as React from 'react'
import {useEffect} from 'react';

function CardTemplate(props) {
  let Foods = props.Foods;
  const puppies = Foods?.puppies || [];
  useEffect(()=>{
    puppies.map((item,i)=>{
      console.log(item.uri + "THIS IS THE IMAGES");
    }) 
  },[puppies])
  

  const position = new Animated.ValueXY();

  const PanResponder1 = PanResponder.create({
     onStartShouldSetPanResponder: (evt, gestureState) => true,
     onPanResponderMove: (evt, gestureState) => {
       position.setValue({ x: gestureState.dx, y: gestureState.dy });
     },
     onPanResponderRelease: (evt, gestureState) => {
     }
   });



 return puppies.map((item,i)=>{
return(
<View style = {{position:'absolute'}}>
<Animated.View key = {item.id} style = {{zIndex:120,top:28, position:'absolute'}}>
      <Image
        style={[styles.rectangleView]}
        source={item.uri}
      />
      </Animated.View>
</View>
)
 });
}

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
    },
    buttonsIconLayout: {
      height: 40,
      borderRadius: Border.br_9xs,
      width: 40,
    },
    shopChildPosition1: {
      top: 0,
    },
    shopShadowBox: {
      left: 37,
      width: 323,
      borderWidth: 1,
      borderColor: 'white',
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
      backgroundColor: 'white',
    },
    postFlexBox: {
      textAlign: "center",
    },
    doneTypo: {
      fontSize: FontSize.size_base,
      textAlign: "center",
      fontFamily: FontFamily.robotoMedium,
      fontWeight: "500",
    },
    uploadPhotosTypo: {
      width: 300,
      fontSize: FontSize.size_base,
      textAlign: "left",
      fontFamily: FontFamily.robotoMedium,
      fontWeight: "500",
    },
    iconLayout: {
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
    },
    buttonsIcon1: {
      marginLeft: 8,
    },
    socialIcons: {
      top: 176,
      flexDirection: "row",
      left: 80,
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
      overflow: "hidden",
    },
    items3: {
      top: 705,
      right: 140,
      width: 162,
      height: 51,
      justifyContent: "flex-end",
      alignItems: "center",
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
      top: 5,
      left: -81,
      width: 36,
      height: 36,
    },
    rectangleIcon: {
      top: 504,
      left: 136,
      borderRadius: 6,
      width: 128,
      height: 33,
    },
    uploadPhotos: {
      top: 510,
      left: 115,
      height: 28,
      color: Color.colorWhite,
    },
    rectangleView: {
      left: 10,
      top: 20,
      width: 63,
      borderColor: Color.colorGainsboro_100,
      backgroundColor: Color.colorGray,
      borderRadius: Border.br_11xs,
      elevation: 2,
      shadowRadius: 2,
      borderWidth: 1,
      borderStyle: "solid",
    },
    shopChild1: {
      top: 560,
      height: 62,
      width: 63,
      borderColor: Color.colorGainsboro_100,
      backgroundColor: Color.colorGray,
      borderRadius: Border.br_11xs,
      elevation: 2,
      shadowRadius: 2,
      shadowOpacity: 1,
      position:'absolute',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowColor: "rgba(0, 0, 0, 0.25)",
    },
    shopChild2: {
      left: 207,
      top: 560,
      width: 63,
      borderColor: Color.colorGainsboro_100,
      backgroundColor: Color.colorGray,
      borderRadius: Border.br_11xs,
      elevation: 2,
      shadowRadius: 2,
      borderWidth: 1,
      borderStyle: "solid",
      position:'absolute',
    },
    shopChild3: {
      top: 560,
      width: 63,
      borderColor: Color.colorGainsboro_100,
      backgroundColor: Color.colorGray,
      borderRadius: Border.br_11xs,
      elevation: 2,
      shadowRadius: 2,
      borderWidth: 1,
      borderStyle: "solid",
      left: 286,
      position:'absolute',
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
      top: 5,
      left: 243,
      width: 36,
      height: 35,
    },
    addCircleSharp: {
      marginLeft: 193.5,
      top: 195,
      left: "50%",
      width: 347,
      height: 576,
    },
    shop: {
      flex: 1,
      width: "100%",
      height: 852,
      overflow: "hidden",
    },
  });
  
  export default CardTemplate;