import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePlayer } from '../context/PlayerContext';
import { Colors, BorderRadius, FontSizes, FontWeights, Spacing, Gradients } from '../constants/theme';

export default function MiniPlayer() {
    const { currentSong, isPlaying, togglePlay, nextSong, prevSong, progress } = usePlayer();

    if (!currentSong) return null;

    return (
        <View style={styles.wrapper}>
            {/* Progress bar */}
            <View style={styles.progressTrack}>
                <LinearGradient
                    colors={[...Gradients.naavix]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressFill, { width: `${progress}%` }]}
                />
            </View>

            <View style={styles.container}>
                {/* Song info */}
                <View style={styles.left}>
                    <Image source={{ uri: currentSong.cover }} style={styles.cover} />
                    <View style={styles.info}>
                        <Text style={styles.title} numberOfLines={1}>{currentSong.title}</Text>
                        <Text style={styles.artist} numberOfLines={1}>{currentSong.artist}</Text>
                    </View>
                </View>

                {/* Controls */}
                <View style={styles.controls}>
                    <TouchableOpacity onPress={prevSong} style={styles.controlBtn}>
                        <Ionicons name="play-skip-back" size={18} color={Colors.foreground} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={togglePlay} style={styles.playBtn}>
                        <LinearGradient
                            colors={[...Gradients.naavix]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.playBtnGradient}
                        >
                            <Ionicons
                                name={isPlaying ? 'pause' : 'play'}
                                size={20}
                                color="#fff"
                                style={!isPlaying ? { marginLeft: 2 } : undefined}
                            />
                        </LinearGradient>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={nextSong} style={styles.controlBtn}>
                        <Ionicons name="play-skip-forward" size={18} color={Colors.foreground} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        backgroundColor: Colors.card,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    progressTrack: {
        height: 2,
        backgroundColor: Colors.muted,
    },
    progressFill: {
        height: '100%',
        borderRadius: 1,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: Spacing.md,
    },
    cover: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.md,
    },
    info: {
        flex: 1,
    },
    title: {
        color: Colors.foreground,
        fontSize: FontSizes.sm,
        fontWeight: FontWeights.semibold,
    },
    artist: {
        color: Colors.mutedForeground,
        fontSize: FontSizes.xs,
        marginTop: 2,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    controlBtn: {
        padding: Spacing.sm,
    },
    playBtn: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    playBtnGradient: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
