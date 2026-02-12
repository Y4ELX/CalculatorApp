import React, { Component } from 'react'
import { Text, StyleSheet, View } from 'react-native'

interface ResultTextProps {
    text: string;
    type: 'main' | 'secondary';
}

export default class ResultText extends Component<ResultTextProps> {
    render() {
        const { text, type } = this.props;
        return (
            <View>
                <Text
                    adjustsFontSizeToFit
                    numberOfLines={1}
                    style={[styles.resultText,
                    type == "main" ? styles.mainResultText : styles.secondaryResultText
                    ]}
                >
                    {text}
                </Text>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    resultText: {
        fontSize: 30,
        color: 'white',
        marginBottom: 10,
        textAlign: 'right' as const,
        fontFamily: 'monospace',
    },

    mainResultText: {
        fontSize: 68,
        color: 'white',
    },

    secondaryResultText: {
        fontSize: 30,
        color: 'gray',
    }
})
