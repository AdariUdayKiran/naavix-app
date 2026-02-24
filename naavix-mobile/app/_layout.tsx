import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PlayerProvider } from '../context/PlayerContext';
import { AuthProvider } from '../context/AuthContext';
import { Colors } from '../constants/theme';

export default function RootLayout() {
    return (
        <AuthProvider>
            <PlayerProvider>
                <StatusBar style="light" />
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: Colors.background },
                        animation: 'slide_from_right',
                    }}
                >
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="playlist/[id]" options={{ animation: 'slide_from_bottom' }} />
                    <Stack.Screen name="liked" options={{ animation: 'slide_from_bottom' }} />
                </Stack>
            </PlayerProvider>
        </AuthProvider>
    );
}
