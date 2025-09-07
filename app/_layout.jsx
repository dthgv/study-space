import { Stack } from "expo-router";

export default function RootLayout() {
  return ( 
    <Stack>
      <Stack.Screen options={{title: 'Main page'}} name='index'/>
      <Stack.Screen options={{title: 'Stopwatch'}} name='stopwatchDisplay'/>
      <Stack.Screen options={{title: 'Statistic'}} name='statDisplay'/>
      <Stack.Screen options={{title: 'Login page'}} name='login'/>
    </Stack>
  )
};
