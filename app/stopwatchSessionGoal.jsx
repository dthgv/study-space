import { TextInput, View, Text, Pressable, ScrollView } from "react-native";
import { useState } from "react";

export default function SessionGoal() {
    const [inputVal, setInputVal] = useState("");
    const [submittedGoals, setSubmittedGoals] = useState([]);
    const [hoverIndex, setHoverIndex] = useState(null);
    
    // ADD GOAL FUNCTION
    const handleAddGoal = () => {
        if (inputVal.trim()) {
            setSubmittedGoals(prevGoals => [...prevGoals, inputVal.trim()]);
            setInputVal("");
        }
    };
    
    //DELETE GOAL FUNCTION
    const deleteGoal = (index) => {
        setSubmittedGoals(prevGoals => prevGoals.filter((_, i) => i !== index));
        setHoverIndex(null); //Reset hover state after delete
    };
    
    //HANDLE MOUSE ENTERING
    const handleMouseEnter = (index) => {
        setHoverIndex(index);
    };
    
    //HANDLE MOUSE LEAVING
    const handleMouseLeave = () => {
        setHoverIndex(null);
    };

    return (
        <View style={{height: 500, width: 300, backgroundColor: '#EDEAE4', borderRadius: 10, position: 'relative', top: 100, padding: 20}}>
            <Text style={{textAlign: 'center', fontSize: 30, fontFamily: 'Montserrat-SemiBold', marginBottom: 20}}>GOAL</Text>
            
            <TextInput 
                value={inputVal}
                onChangeText={setInputVal}
                style={{
                    borderColor: 'black', 
                    borderWidth: 1, 
                    width: '85%', 
                    marginHorizontal: 'auto',
                    padding: 8,
                    borderRadius: 5,
                    marginBottom: 15
                }}
                placeholder="Enter your goal"
            />
            
            <Pressable 
                onPress={handleAddGoal}
                style={{
                    padding: 12, 
                    backgroundColor: 'blue', 
                    marginBottom: 20,
                    borderRadius: 5
                }}
            >
                <Text style={{color: 'white', textAlign: 'center', fontWeight: 'bold'}}>Add Goal</Text>
            </Pressable>

            <ScrollView 
                style={{ 
                    maxHeight: 300,
                    borderWidth: 1,
                    borderColor: '#d1d9cc',
                    borderRadius: 5,
                }}
            >
                <View style={{flexDirection: 'column'}}>
                    {submittedGoals.map((goal, index) => (
                        <Pressable
                            key={index}
                            onPress={() => deleteGoal(index)}
                            onHoverIn={() => handleMouseEnter(index)}
                            onHoverOut={handleMouseLeave}
                            style={{
                                flexDirection: 'row',
                                marginBottom: 8,
                                paddingHorizontal: 5,
                            }}
                        >
                            <Text 
                                style={{
                                    fontSize: 16,
                                    color: hoverIndex === index ? '#999' : 'red', //TERNARY OPERATOR TO DISPLAY DIFFERENT STYLE WHEN IT IS HOVER AND WHEN IT IS NOT
                                    backgroundColor: 'white',
                                    padding: 10,
                                    borderRadius: 5,
                                    borderWidth: 1,
                                    borderColor: hoverIndex === index ? '' : 'gray',
                                    flex: 1,
                                    minWidth: '100%',
                                    textDecorationLine: hoverIndex === index ? 'line-through' : 'none',
                                    textDecorationColor: 'gray',
                                    textDecorationStyle: 'solid',
                                }}
                                numberOfLines={2}
                                ellipsizeMode="tail"
                            >
                                {goal}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}