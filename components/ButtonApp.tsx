import React, { Component, JSX } from 'react'
import * as Haptics from 'expo-haptics';
import { Pressable, Text, View, Animated } from 'react-native'

interface ButtonAppProps {
    value: string | JSX.Element;
    onPress: () => void;
    isWide?: boolean;
    isTall?: boolean;
    color?: 'gray' | 'blue';
}

export default class ButtonApp extends Component<ButtonAppProps> {
    private scaleAnim = new Animated.Value(1);

    handlePressIn = () => {
        Animated.spring(this.scaleAnim, {
            toValue: 1.2,
            useNativeDriver: true,
            friction: 3,
        }).start();
    };

    handlePressOut = () => {
        Animated.spring(this.scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            friction: 3,
        }).start();
    };

    render() {
        let buttonStyle = { ...styles.button };

        if (this.props.isWide) {
            buttonStyle = { ...buttonStyle, width: 165 };
        }

        if (this.props.isTall) {
            buttonStyle = { ...buttonStyle, height: 165 };
        }

        return (
            <Animated.View style={{ margin: 5, transform: [{ scale: this.scaleAnim }] }}>
                <Pressable
                    onPressIn={this.handlePressIn}
                    onPressOut={this.handlePressOut}
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        this.props.onPress();
                    }}
                    style={({ pressed }) => [
                        buttonStyle,
                        pressed && styles.buttonActive,
                        this.props.color === 'blue' && { backgroundColor: '#0084ffab' },
                        this.props.color === 'blue' && pressed && { backgroundColor: '#0084ff' },
                        this.props.color === 'gray' && { backgroundColor: 'rgba(255, 255, 255, 0.36)' },
                        this.props.color === 'gray' && pressed && { backgroundColor: 'rgba(255, 255, 255, 0.61)' },
                    ]}
                >
                    <Text style={{ color: 'white', fontSize: 30 }}>{this.props.value}</Text>
                </Pressable>
            </Animated.View>
        )
    }
}

const styles = {
    button: {
        width: 75,
        height: 75,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        overflow: 'hidden' as 'hidden',
        justifyContent: 'center' as 'center',
        alignItems: 'center' as 'center',
        // Sombra para iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 32,
        // Sombra para Android
        elevation: 8,
    },

    buttonActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
    }
}   
