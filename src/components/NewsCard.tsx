import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity, Linking, Platform } from 'react-native';
import ViewShot from 'react-native-view-shot';
import Share from 'react-native-share';
import { NewsItem } from '../data/newsData';

const { width, height } = Dimensions.get('window');

interface NewsCardProps {
    item: NewsItem;
    index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ item, index }) => {
    const viewShotRef = useRef<ViewShot>(null);

    const handleShare = async () => {
        try {
            const uri = await viewShotRef.current?.capture();
            if (!uri) return;

            const shareOptions = {
                title: item.title,
                message: `${item.title}\n\n${item.description}\n\nRead more at: ${item.url}`,
                url: uri, // The captured image
                subject: item.title, // for email
            };

            await Share.open(shareOptions);
        } catch (error) {
            console.log('Error sharing:', error);
        }
    };

    return (
        <View style={styles.container}>
            {/* We capture this view for sharing */}
            <ViewShot
                ref={viewShotRef}
                style={styles.cardContent}
                options={{ format: 'jpg', quality: 0.9 }}
            >
                <Image source={{ uri: item.imageUrl }} style={styles.image} />

                <View style={styles.textContainer}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                    <Text style={styles.author}>Short by {item.author} / {item.date}</Text>
                </View>
            </ViewShot>

            {/* Footer is outside ViewShot if we don't want it in the image, 
          but Inshorts usually has the whole card. 
          Let's keep the footer (read more) separate or part of it? 
          Usually share image is just the content. 
      */}

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    More at <Text style={styles.link} onPress={() => Linking.openURL(item.url)}>{new URL(item.url || 'https://google.com').hostname}</Text>
                </Text>
            </View>

            {/* Share Button Overlay or Bottom Bar */}
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
                <Text style={styles.shareButtonText}>Share this news</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: width,
        height: height,
        backgroundColor: 'black', // Inshorts dark theme vibe
    },
    cardContent: {
        flex: 1,
        backgroundColor: '#fff',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        overflow: 'hidden',
        marginBottom: 80, // Space for footer
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },
    textContainer: {
        padding: 16,
        flex: 1,
        justifyContent: 'flex-start',
    },
    title: {
        fontSize: 22,
        fontWeight: '300',
        color: '#000',
        marginBottom: 10,
        fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-light',
    },
    description: {
        fontSize: 16,
        color: '#444',
        lineHeight: 24,
        flex: 1,
    },
    author: {
        fontSize: 12,
        color: '#888',
        marginTop: 10,
        fontStyle: 'italic',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: 80,
        backgroundColor: 'black',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    footerText: {
        color: 'white',
        fontSize: 14,
    },
    link: {
        fontWeight: 'bold',
    },
    shareButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#f44336',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        elevation: 5,
        zIndex: 10,
    },
    shareButtonText: {
        color: 'white',
        fontWeight: 'bold',
    }
});

export default NewsCard;
