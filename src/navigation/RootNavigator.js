import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AddImportantTaskScreen from '../screens/AddImportantTaskScreen';
import AddRegularTaskScreen from '../screens/AddRegularTaskScreen';
import TaskListScreen from '../screens/TaskListScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = ({
  isLoggedIn,
  setIsLoggedIn,
  username,
  setUsername,
}) => {
  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ animationEnabled: false }}
          />
          <Stack.Screen
            name="AddImportant"
            component={AddImportantTaskScreen}
          />
          <Stack.Screen
            name="AddRegular"
            component={AddRegularTaskScreen}
          />
          <Stack.Screen
            name="TaskList"
            component={TaskListScreen}
          />
          <Stack.Screen
            name="Settings"
            component={(props) => (
              <SettingsScreen
                {...props}
                username={username}
                setIsLoggedIn={setIsLoggedIn}
              />
            )}
          />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="Login"
            component={(props) => (
              <LoginScreen
                {...props}
                setIsLoggedIn={setIsLoggedIn}
                setUsername={setUsername}
              />
            )}
            options={{ animationEnabled: false }}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
