import { Button, StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  NavigationContainer,
  type NavigationProp,
  type ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function First() {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  return (
    <View style={[styles.screen, { backgroundColor: '#ffd6a5' }]}>
      <Text style={styles.title}>First</Text>
      <Button title="plain" onPress={() => navigation.navigate('Second')} />
      <Button
        title="nested"
        onPress={() =>
          navigation.navigate('Second', { screen: 'Inner', params: { x: 1 } })
        }
      />
      <Text style={styles.hint}>
        1. Tap "plain", then "back" (Second is now visited).{'\n'}
        2. Tap "nested": First vanishes instantly and Second's slide starts
        over.{'\n'}
        3. Tap "plain" instead: one smooth slide.
      </Text>
    </View>
  );
}

function Inner() {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  return (
    <View style={[styles.screen, { backgroundColor: '#a0c4ff' }]}>
      <Text style={styles.title}>Second › Inner</Text>
      <Button title="back" onPress={() => navigation.navigate('First')} />
    </View>
  );
}

function SecondStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Inner" component={Inner} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ animation: 'shift' }}>
        <Tab.Screen name="First" component={First} />
        <Tab.Screen name="Second" component={SecondStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  hint: {
    marginTop: 24,
    textAlign: 'center',
  },
});
