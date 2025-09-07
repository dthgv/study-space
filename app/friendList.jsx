import { View, Text, ScrollView } from 'react-native';
import FriendCard from './friendCard.jsx';
import { friendlist } from './database.jsx';
import styles from './styleSheet.ts';



export default function FriendList() {
    let first = true;
    return (
        <View style={styles.friendList}>
            <View style={{backgroundColor: '#F4C430', height: '10%', width: '100%', borderTopLeftRadius: 10, borderTopRightRadius: 10}}></View>
            <ScrollView >
                {Object.keys(friendlist).map((key) => {
                    const friend = friendlist[key];
                    if (friend.online) {
                        return (
                            <FriendCard
                                key={key}
                                avatar={friend.avatar}
                                name={key}
                                style={styles.friendCard}
                            />
                        );
                        
                    }
                    
                })}
            </ScrollView>
        </View>
    )
};