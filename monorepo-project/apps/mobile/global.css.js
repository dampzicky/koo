import { cssInterop } from "nativewind";
import { Text, View, Pressable } from "react-native";

// NativeWind v4 CSS Interop
cssInterop(Text, { className: "style" });
cssInterop(View, { className: "style" });
cssInterop(Pressable, { className: "style" });
