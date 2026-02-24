import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { teluguSongs, genres, artists } from '../../data/mockData';
import SongCard from '../../components/SongCard';
import ArtistCard from '../../components/ArtistCard';
import { Colors, FontSizes, FontWeights, Spacing, BorderRadius } from '../../constants/theme';

export default function SearchScreen() {
    const [query, setQuery] = useState('');

    const filteredSongs = teluguSongs.filter(
        (song) =>
            song.title.toLowerCase().includes(query.toLowerCase()) ||
            song.artist.toLowerCase().includes(query.toLowerCase()) ||
            song.album.toLowerCase().includes(query.toLowerCase())
    );

    const filteredArtists = artists.filter((artist) =>
        artist.name.toLowerCase().includes(query.toLowerCase())
    );

    const trendingSearches = ['Srivalli', 'Sid Sriram', 'Naatu Naatu', 'Buttabomma', 'Anirudh'];
    const isSearching = query.length > 0;

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <Text style={styles.heading}>Search</Text>

                {/* Search Bar */}
                <View style={styles.searchBarContainer}>
                    <Ionicons name="search" size={20} color={Colors.mutedForeground} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="What do you want to listen to?"
                        placeholderTextColor={Colors.mutedForeground}
                        value={query}
                        onChangeText={setQuery}
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => setQuery('')}>
                            <Ionicons name="close-circle" size={20} color={Colors.mutedForeground} />
                        </TouchableOpacity>
                    )}
                </View>

                {!isSearching ? (
                    <>
                        {/* Trending Searches */}
                        <View style={styles.section}>
                            <View style={styles.trendingHeader}>
                                <Ionicons name="trending-up" size={18} color={Colors.primary} />
                                <Text style={styles.sectionTitle}>Trending Searches</Text>
                            </View>
                            <View style={styles.chipsRow}>
                                {trendingSearches.map((search) => (
                                    <TouchableOpacity
                                        key={search}
                                        style={styles.chip}
                                        onPress={() => setQuery(search)}
                                    >
                                        <Text style={styles.chipText}>{search}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Browse by Genre */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Browse All</Text>
                            <View style={styles.genreGrid}>
                                {genres.map((genre) => (
                                    <TouchableOpacity key={genre.id} style={styles.genreCard} activeOpacity={0.8}>
                                        <LinearGradient
                                            colors={[...genre.colors]}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 1 }}
                                            style={styles.genreGradient}
                                        >
                                            <Text style={styles.genreName}>{genre.name}</Text>
                                            <Image
                                                source={{ uri: genre.image }}
                                                style={styles.genreImage}
                                            />
                                        </LinearGradient>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Popular Artists */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Popular Artists</Text>
                            <FlatList
                                data={artists}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => <ArtistCard artist={item} />}
                            />
                        </View>
                    </>
                ) : (
                    <>
                        {/* Search Results — Artists */}
                        {filteredArtists.length > 0 && (
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Artists</Text>
                                <FlatList
                                    data={filteredArtists}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => <ArtistCard artist={item} />}
                                />
                            </View>
                        )}

                        {/* Search Results — Songs */}
                        {filteredSongs.length > 0 && (
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Songs</Text>
                                <FlatList
                                    data={filteredSongs}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => <SongCard song={item} />}
                                />
                            </View>
                        )}

                        {/* No results */}
                        {filteredSongs.length === 0 && filteredArtists.length === 0 && (
                            <View style={styles.noResults}>
                                <Text style={styles.noResultsText}>No results found for "{query}"</Text>
                                <Text style={styles.noResultsHint}>Try searching for something else</Text>
                            </View>
                        )}
                    </>
                )}

                <View style={{ height: 140 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        flex: 1,
        paddingHorizontal: Spacing['2xl'],
    },
    heading: {
        fontSize: FontSizes['3xl'],
        fontWeight: FontWeights.bold,
        color: Colors.foreground,
        textAlign: 'center',
        marginTop: Spacing['2xl'],
        marginBottom: Spacing['2xl'],
    },
    searchBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: BorderRadius['2xl'],
        paddingHorizontal: Spacing.lg,
        height: 52,
        gap: Spacing.md,
        marginBottom: Spacing['3xl'],
    },
    searchInput: {
        flex: 1,
        color: Colors.foreground,
        fontSize: FontSizes.base,
    },
    section: {
        marginBottom: Spacing['3xl'],
    },
    trendingHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: FontSizes.lg,
        fontWeight: FontWeights.bold,
        color: Colors.foreground,
        marginBottom: Spacing.lg,
    },
    chipsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    chip: {
        backgroundColor: Colors.card,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    chipText: {
        color: Colors.foreground,
        fontSize: FontSizes.sm,
        fontWeight: FontWeights.medium,
    },
    genreGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    genreCard: {
        width: '48%',
        aspectRatio: 2,
        borderRadius: BorderRadius['2xl'],
        overflow: 'hidden',
    },
    genreGradient: {
        flex: 1,
        padding: Spacing.lg,
        position: 'relative',
        overflow: 'hidden',
    },
    genreName: {
        color: '#fff',
        fontSize: FontSizes.lg,
        fontWeight: FontWeights.bold,
    },
    genreImage: {
        position: 'absolute',
        right: -10,
        bottom: -10,
        width: 60,
        height: 60,
        borderRadius: BorderRadius.md,
        opacity: 0.7,
        transform: [{ rotate: '12deg' }],
    },
    noResults: {
        alignItems: 'center',
        paddingVertical: Spacing['5xl'],
    },
    noResultsText: {
        color: Colors.mutedForeground,
        fontSize: FontSizes.xl,
        fontWeight: FontWeights.semibold,
    },
    noResultsHint: {
        color: Colors.mutedForeground,
        fontSize: FontSizes.sm,
        marginTop: Spacing.sm,
    },
});
