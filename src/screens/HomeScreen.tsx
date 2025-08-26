import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

const HomeScreen = () => {
    const [color, setColor] = useState(false)
  return (
    <View>
      <Text style={color ? styles.textGreen : styles.textRed}>HomeScreen</Text>
      <TouchableOpacity onPress={()=>setColor(!color)}>
        <Text>
            ChangeColor
        </Text>
      </TouchableOpacity>
    </View>

  )
}

export default HomeScreen

const styles = StyleSheet.create({
    textGreen : {
        color : "green",
        fontSize : 23
    },
    textRed:{
        color : "red",
        fontSize : 23
    }
})