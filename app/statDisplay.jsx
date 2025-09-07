import { View, Text } from 'react-native';
import { user } from './database.jsx';
import { LineChart } from 'react-native-gifted-charts'

export default function StatDisplay() {
    
    const weeklyHours = user.weeklyHours;
    const mean = Math.round((weeklyHours.reduce((sum, hours) => sum + hours, 0) / weeklyHours.length) * 100) / 100;
    
    // Standard deviation cal
    const squaredDifferences = weeklyHours.map(hours => Math.pow(hours - mean, 2));
    const variance = squaredDifferences.reduce((sum, squaredDiff) => sum + squaredDiff, 0) / weeklyHours.length;
    const sd = Math.round(Math.sqrt(variance) * 100) / 100;
    

    const totalWeeklyHours = weeklyHours.reduce((sum, hours) => sum + hours, 0);


    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
            backgroundColor: '#F5F5F5' 
        }}>
            {/* Main box container */}
            <View style={{
                flexDirection: 'row',
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#CCCCCC', 
                padding: 20,
                width: '100%'
            }}>
                
                {/* Left side - all the stats numbers */}
                <View style={{flex: 1}}>
                    <View style={{
                        backgroundColor: '#E8F5E8', 
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: '#C8E6C9', 
                        padding: 15,
                        marginBottom: 15
                    }}>
                        <Text style={{fontSize: 16, fontWeight: '600', color: '#2E7D32', marginBottom: 10}}>
                            Study Statistics
                        </Text>
                        
                        <View style={{flexDirection: 'row', flexWrap:'wrap'}}>
                            <View style={{ flexDirection: 'column', gap: 8, marginRight: 30}}>
                                <Text style={{color: '#424242'}}>Weekly average hours: </Text>
                                <Text style={{color: '#424242'}}>Weekly standard deviation : </Text>
                                <Text style={{color: '#424242'}}>Monthly hours: </Text>
                                <Text style={{color: '#424242'}}>Monthly average hours: </Text>
                                <Text style={{color: '#424242'}}>All time hours:  </Text>
                                <Text style={{color: '#424242'}}>Monthly highest rank: </Text>
                                <Text style={{color: '#424242'}}>All time highest rank: </Text>
                            </View>
                            <View style={{flexDirection: 'column', alignItems: 'flex-end', gap: 8}}>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{mean} hours</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{sd} hours</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{user.monthlyHours} hours</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{Math.round(100*user.monthlyHours / user.monthlyDays) / 100} hours</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{user.alltimeHours} hours</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{user.monthlyHighestRank}</Text>
                                <Text style={{color: '#1565C0', fontWeight: '500'}}>{user.alltimeHighestRank}</Text>
                            </View>
                        </View>
                    </View>
                </View>
                
                {/* Right side - split into two boxes */}
                <View style={{flex: 1, justifyContent: 'space-between', marginLeft: 15}}>
                    
                    {/* Top box for weekly total hours */}
                    <View style={{
                        backgroundColor: '#FFF3E0', 
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: '#FFE0B2',
                        padding: 15,
                        marginBottom: 10,
                        alignItems: 'center'
                    }}>
                        <Text style={{fontSize: 16, fontWeight: '600', color: '#EF6C00', marginBottom: 5}}>
                            This Week Total
                        </Text>
                        <Text style={{fontSize: 20, fontWeight: 'bold', color: '#E65100'}}>
                            {totalWeeklyHours} hours
                        </Text>
                    </View>
                    
                    {/* Bottom box for current ranks */}
                    <View style={{
                        backgroundColor: '#E8EAF6', 
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: '#C5CAE9',
                        padding: 15,
                        alignItems: 'center'
                    }}>
                        <Text style={{fontSize: 16, fontWeight: '600', color: '#3949AB', marginBottom: 10}}>
                            Current Ranking
                        </Text>
                        <View style={{flexDirection: 'row', justifyContent: 'space-around', width: '100%'}}>
                            <View style={{alignItems: 'center'}}>
                                <Text style={{fontSize: 14, color: '#424242'}}>Monthly</Text>
                                <Text style={{fontSize: 18, fontWeight: 'bold', color: '#283593'}}>#{user.monthlyRank}</Text>
                            </View>
                            <View style={{alignItems: 'center'}}>
                                <Text style={{fontSize: 14, color: '#424242'}}>All Time</Text>
                                <Text style={{fontSize: 18, fontWeight: 'bold', color: '#283593'}}>#{user.alltimeRank}</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}