import { View } from "react-native";
import Stopwatch from "./stopwatch";
import SessionGoal from './stopwatchSessionGoal';
import style from './styleSheet'


export default function StopwatchApp() {
    return (
        <View style={{flex: 1, flexDirection: "row" , display: 'flex', 
            alignItems: "space-around", justifyContent: 'space-around',
            backgroundColor: '#ffb2479b',
            }}
        >  
            <Stopwatch style={style.stopwatch}></Stopwatch>
            <SessionGoal>

            </SessionGoal>
        </View>
    )       
};  