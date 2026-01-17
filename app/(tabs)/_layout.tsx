import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0F4C3A',
        tabBarInactiveTintColor: '#7B857F',
        tabBarStyle: {
          backgroundColor: '#F8F6F0',
          borderTopColor: '#E2DDD0',
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: 'SpaceMono',
          fontSize: 11,
        },
      }}>
      <Tabs.Screen
        name="fathul"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Menu',
          tabBarIcon: ({ color }) => <FontAwesome size={26} name="coffee" color={color} />,
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          tabBarIcon: ({ color }) => <FontAwesome size={26} name="star" color={color} />,
        }}
      />
    </Tabs>
  );
}
