import { View, Text, Image, Pressable } from 'react-native';
import React, { useState } from 'react';
import styles from './styleSheet.ts'


export default function friendCard(props) {
    const [isHovered, setIsHovered] = useState(false)
    return (
        <View style={styles.friendCard}>
            <Image source={props.avatar} />
            <Pressable 
                onHoverIn={() => setIsHovered(true)} 
                onHoverOut={() => setIsHovered(false)} 
                style={isHovered? {backgroundColor: '#cfd4d0',} : null}>
                <Text>{props.name}</Text>
            </Pressable>
        </View>
    )
}   