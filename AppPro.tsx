import React, { JSX } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, useColorScheme } from 'react-native'

const AppPro = (): JSX.Element => {

    const isDarkMode = useColorScheme() === 'dark';

    return (

        <View style={styles.container}>
            <Text style={isDarkMode ? styles.textWhite : styles.textDark}>
                Hello Akash
            </Text>
        </View>

    )

};
const styles = StyleSheet.create(
    {
        container: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center'
        },
        textWhite: {
            fontSize : 23,
            color: "#f9f1f1ff"
        },
        textDark: {
            fontSize : 23,
            color: "#630deeff",
            backgroundColor: "#d1d1f7ff",
            padding: 10,
            borderRadius : 10
        }
    }
)

export default AppPro;
