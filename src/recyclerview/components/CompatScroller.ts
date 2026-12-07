import type React from "react";
import { ScrollView, Animated } from "react-native";

const AnimatedScrollView = Animated.ScrollView;

/** Regular scroll view component */
export const CompatScroller = ScrollView;

/**
 * Instance type of the regular scroll view, as handed to refs.
 * Derived from the component so it resolves to the `ScrollView` class with the
 * legacy typings and to `ScrollViewInstance` with React Native's Strict
 * TypeScript API, where `ScrollView` is not a class.
 */
export type CompatScroller = React.ComponentRef<typeof ScrollView>;

/** Animated scroll view component for smooth scrolling animations */
export { AnimatedScrollView as CompatAnimatedScroller };
