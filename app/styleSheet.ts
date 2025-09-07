import { StyleSheet } from "react-native";

const globalStyle = StyleSheet.create({
    container: {
        width: '30%',
        height: '20%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'blue'
    },
    card: {
        flex: 1,
        borderRadius: 10,   
    },
    friendCard:{
        width: '100%',
        height: 30,
        backgroundColor: '#FAF9F6',
        fontSize: 14,
        color: 'green',
        borderBottomColor: '#b6bab7',
        borderBottomWidth: 1, 
        paddingLeft: 5,
        paddingTop: 5,
        margin: 0,
    },
    loginContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'lightgray'
    },
        loginTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: 'black'
    },
        inputGroup: {
        marginBottom: 20
    },
        inputLabel: {
        fontSize: 16,
        marginBottom: 5,
        color: 'black',
        fontWeight: '500'
    },
        input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 12,
        fontSize: 16
    },
        loginButton: {
        backgroundColor: 'blue',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20
    },
        loginButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold'
    },
        forgotPassword: {
        color: 'blue',
        textAlign: 'center',
        fontSize: 14
    },
    friendList:{
        flexDirection: 'column',
        justifyContent: 'flex-start',
        width: '30%',
        height: '30%',
        backgroundColor: 'white',
        position: 'absolute',
        right: 70,
        top: 50,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    buttonTimer:{
        width: 100,
        height: 50,
        backgroundColor: 'black',   
        gap: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stopwatch:{
        position: 'absolute',
        top: 70,
        right: 20,
    },
    stopwatchLink:{
        width: '30%',
        height: '30%',
        backgroundColor: '#d6837a',
        borderRadius: 20,
        textAlign: "center",
        fontSize: 30,
        justifyContent: "center",
        alignItems: "center",
        position: 'absolute',
        top: 50,
        left : 100,
        overflow: 'hidden',
    },
    statLink:{
        width: '30%',
        height: '30%',
        backgroundColor: '#f7bf4eff',
        borderRadius: 20,
        textAlign: "center",
        fontSize: 30,
        justifyContent: "center",
        alignItems: "center",
        position: 'absolute',
        bottom: 80,
        left : 100,
        overflow: 'hidden',
    }

}); 

export default globalStyle;