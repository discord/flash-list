import type React from "react";
import { View, Animated } from "react-native";

/** Regular view component */
export const CompatView = View;

/**
 * Instance type of the regular view, as handed to refs.
 * Derived from the component so it resolves to the `View` class with the
 * legacy typings and to the host instance with React Native's Strict
 * TypeScript API, where `View` is not a class.
 */
export type CompatView = React.ComponentRef<typeof View>;

const AnimatedView = Animated.View;

/** Animated view component for smooth animations */
export { AnimatedView as CompatAnimatedView };
