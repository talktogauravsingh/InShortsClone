import React from 'react';
import { StyleSheet, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import NewsCard from './NewsCard';
import { newsData } from '../data/newsData';

const Feed = () => {
    return (
        <PagerView style={styles.pagerView} initialPage={0} orientation="vertical">
            {newsData.map((item, index) => (
                <View key={item.id} collapsable={false}>
                    <NewsCard item={item} index={index} />
                </View>
            ))}
        </PagerView>
    );
};

const styles = StyleSheet.create({
    pagerView: {
        flex: 1,
        backgroundColor: 'black',
    },
});

export default Feed;
