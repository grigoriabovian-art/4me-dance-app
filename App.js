import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import DirectionsScreen from './screens/DirectionsScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import PricesScreen from './screens/PricesScreen';
import BookingScreen from './screens/BookingScreen';

const Tab = createBottomTabNavigator();

// ---- Custom geometric tab icons (no external dependencies) ----

function HomeIcon({ color, size }) {
  const s = size * 0.55;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* House roof */}
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: s * 0.6,
          borderRightWidth: s * 0.6,
          borderBottomWidth: s * 0.5,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderBottomColor: color,
        }}
      />
      {/* House body */}
      <View
        style={{
          width: s * 0.8,
          height: s * 0.55,
          backgroundColor: color,
          marginTop: -1,
        }}
      />
    </View>
  );
}

function DirectionsIcon({ color, size }) {
  const s = size * 0.45;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Grid 2x2 */}
      <View style={{ flexDirection: 'row', gap: 3 }}>
        <View style={{ width: s * 0.45, height: s * 0.45, backgroundColor: color, borderRadius: 3 }} />
        <View style={{ width: s * 0.45, height: s * 0.45, backgroundColor: color, borderRadius: 3 }} />
      </View>
      <View style={{ flexDirection: 'row', gap: 3, marginTop: 3 }}>
        <View style={{ width: s * 0.45, height: s * 0.45, backgroundColor: color, borderRadius: 3 }} />
        <View style={{ width: s * 0.45, height: s * 0.45, backgroundColor: color, borderRadius: 3 }} />
      </View>
    </View>
  );
}

function ScheduleIcon({ color, size }) {
  const s = size * 0.5;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Clock circle */}
      <View
        style={{
          width: s,
          height: s,
          borderRadius: s / 2,
          borderWidth: 2.2,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: s * 0.15,
        }}
      >
        {/* Clock hands */}
        <View
          style={{
            width: 2,
            height: s * 0.28,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            width: s * 0.22,
            height: 2,
            backgroundColor: color,
            position: 'absolute',
            top: s * 0.45,
            left: s * 0.45,
          }}
        />
      </View>
    </View>
  );
}

function PricesIcon({ color, size }) {
  const s = size * 0.5;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Tag / diamond shape */}
      <View
        style={{
          width: s * 0.85,
          height: s,
          borderRadius: 4,
          borderWidth: 2.2,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            width: s * 0.2,
            height: s * 0.2,
            borderRadius: s * 0.1,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

function BookingIcon({ color, size }) {
  const s = size * 0.5;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Pencil / edit icon */}
      <View
        style={{
          width: s * 0.3,
          height: s * 0.75,
          backgroundColor: color,
          borderRadius: 2,
          transform: [{ rotate: '-30deg' }],
        }}
      />
      <View
        style={{
          width: s * 0.6,
          height: 2,
          backgroundColor: color,
          marginTop: 3,
        }}
      />
    </View>
  );
}

const THEME = {
  dark: true,
  colors: {
    primary: '#FF007F',
    background: '#050505',
    card: '#0A0A0A',
    text: '#FFFFFF',
    border: '#1A1A1A',
    notification: '#FF007F',
  },
};

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer theme={THEME}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: styles.tabBar,
            tabBarActiveTintColor: '#FF007F',
            tabBarInactiveTintColor: '#666666',
            tabBarLabelStyle: styles.tabBarLabel,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarLabel: 'Главная',
              tabBarIcon: ({ color, size }) => <HomeIcon color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Directions"
            component={DirectionsScreen}
            options={{
              tabBarLabel: 'Направления',
              tabBarIcon: ({ color, size }) => <DirectionsIcon color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Schedule"
            component={ScheduleScreen}
            options={{
              tabBarLabel: 'Расписание',
              tabBarIcon: ({ color, size }) => <ScheduleIcon color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Prices"
            component={PricesScreen}
            options={{
              tabBarLabel: 'Цены',
              tabBarIcon: ({ color, size }) => <PricesIcon color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Booking"
            component={BookingScreen}
            options={{
              tabBarLabel: 'Запись',
              tabBarIcon: ({ color, size }) => <BookingIcon color={color} size={size} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0A0A0A',
    borderTopColor: '#1A1A1A',
    borderTopWidth: 1,
    height: 88,
    paddingBottom: 28,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
