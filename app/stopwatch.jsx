import { useEffect, useState } from "react";
import { Text, View, Pressable, TextInput } from 'react-native';
import style from './styleSheet'

export default function stopwatch () {
    const [time, setTime] = useState(0);  // time in milisec
    const [isRunning, setIsRunning] = useState(false);
    const [inputMinute, setInputMinute] = useState("0");  // user put minute
    
    useEffect(() => {
        if (isRunning && time > 0) { 
            setTimeout(() => {
                setTime(prev => prev - 1000)  // minus 1 sec
            }, 1000)
        }
    },[isRunning, time])
    
    // functin to set the time from user
    const setTimeFromUser = () => {
        const minutes = parseInt(inputMinute) || 0;  // get minute 
        setTime(minutes * 60 * 1000);  // convert to milisec
        setIsRunning(false);  
    };

    // reset everything
    const resetAll = () => {
        setIsRunning(false);
        setTime(0);
        setInputMinute("0");
    };

    function formatTime (milliseconds) {
        let total_seconds = parseInt(Math.floor( milliseconds / 1000));
        let total_minutes = parseInt(Math.floor( milliseconds / 1000 / 60));
        let total_hours = parseInt(Math.floor( total_minutes / 60));

        let seconds = parseInt(total_seconds % 60);
        let minutes = parseInt(total_minutes % 60);
        let hours = parseInt(total_hours % 60);

        return `${hours}:${minutes}:${seconds}`
    }

    return (
        <View style={{height: 400, width: 500, alignItems: 'center', backgroundColor:'#FCF7DE', borderRadius: 20, padding: 20}}>
            <Text style={{fontSize: 80, color: 'black', marginBottom: 20}}>{formatTime(time)}</Text>
            
            <View style={{flexDirection: 'row', marginBottom: 20, alignItems: 'center'}}>
                <Text style={{color: 'black', fontSize: 20, marginRight: 10}}>Minutes:</Text>
                <TextInput
                    value={inputMinute}
                    onChangeText={setInputMinute}
                    style={{width: 80, height: 40, backgroundColor: 'white', textAlign: 'center', borderRadius: 5}}
                    keyboardType="numeric"
                />
                <Pressable 
                    onPress={setTimeFromUser}
                    style={{backgroundColor: 'blue', padding: 10, borderRadius: 5, marginLeft: 10}}
                >
                    <Text style={{color: 'white'}}>Set</Text>
                </Pressable>
            </View>
            
            <View style={{height: 100, width: 400, flexDirection: 'row', justifyContent: 'space-evenly',}}>
                <Pressable 
                    onPress={() => setIsRunning(true)} 
                    style={style.buttonTimer}> 
                    <Text style={{color: 'white', fontSize: 20}}>Start</Text> 
                </Pressable>
                <Pressable 
                    onPress={() => setIsRunning(false)} 
                    style={style.buttonTimer}> 
                    <Text style={{color: 'white', fontSize: 20}}>Stop</Text> 
                </Pressable>
                <Pressable 
                    onPress={resetAll} 
                    style={style.buttonTimer}> 
                    <Text style={{color: 'white', fontSize: 20}}>Clear</Text> 
                </Pressable>
            </View>
        </View>
    )
}