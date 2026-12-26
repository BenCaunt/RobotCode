import { WRAPPED_START as START } from "@t3tools/client-runtime/state/wrapped";
import { ROBOT_MARK, ROBOT_MARK_PATH, ROBOT_MARK_VIEW_BOX } from "@t3tools/shared/robotMark";
import { View } from "react-native";
import Svg, { Defs, G, LinearGradient, Mask, Path, Rect, Stop } from "react-native-svg";

/** The robot on its own reflection. */
export function RobotReflection({ width }: { readonly width: number }) {
  const height = Math.min(180, Math.round(width * 0.45));
  const mark = Math.round((height * ROBOT_MARK.width) / ROBOT_MARK.height);
  const depth = Math.round(height * 0.86);
  return (
    <View>
      <View style={{ paddingHorizontal: 24 }}>
        <Svg width={mark} height={height} viewBox={ROBOT_MARK_VIEW_BOX}>
          <Path d={ROBOT_MARK_PATH} fillRule="evenodd" fill={START.accent} />
        </Svg>
      </View>
      <View
        style={{
          borderTopWidth: 3,
          borderTopColor: START.accent,
          experimental_backgroundImage: `linear-gradient(${START.water}, ${START.bg} 85%)`,
          paddingHorizontal: 24,
          height: depth,
          overflow: "hidden",
        }}
      >
        <Svg width={mark} height={height} viewBox={ROBOT_MARK_VIEW_BOX}>
          <Defs>
            <LinearGradient id="depth" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#fff" stopOpacity="0.42" />
              <Stop offset="0.72" stopColor="#fff" stopOpacity="0" />
            </LinearGradient>
            <Mask id="fade">
              <Rect {...ROBOT_MARK} fill="url(#depth)" />
            </Mask>
          </Defs>
          <G mask="url(#fade)">
            <Path
              d={ROBOT_MARK_PATH}
              fillRule="evenodd"
              fill={START.accent}
              transform={`translate(0, ${2 * (ROBOT_MARK.y + ROBOT_MARK.height)}) scale(1, -1)`}
            />
          </G>
        </Svg>
      </View>
    </View>
  );
}
