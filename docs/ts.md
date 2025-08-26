so we use type script because in jsx if we write function like this 

function App () {
    // it dont trough any error but crash the app
}

but in typescript to overcaome the crash the app

function App (): JSX.Element(){
    // if i write this , than it through an error before execution , and says , use voide if we dont return anythings
}

so the write code in tsx like 

function App (): JSX.Element () {
    void and something
}

another example 

function App (): JSX.Element () {
    return ("hello jsx")
}

it through another error and says return jsx element like below code

fucntion App (): JSX.Element () {
    return (
        <SafeAreaView>
        <View>
        <Text>
        hello jsx
        <Text/>
        <View/>
        <SafeAreaView/>
    )
}

so above code doesnt through any things 

so typescript aware us before any risk 

but but jsx not

bye 