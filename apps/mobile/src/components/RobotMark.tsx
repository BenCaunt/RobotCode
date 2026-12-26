import { ROBOT_MARK, ROBOT_MARK_PATH, ROBOT_MARK_VIEW_BOX } from "@t3tools/shared/robotMark";
import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

export function RobotMark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = ROBOT_MARK.width / ROBOT_MARK.height;
  return (
    <Svg
      accessibilityLabel="Robot Code"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox={ROBOT_MARK_VIEW_BOX}
    >
      <ThemedPath
        d={ROBOT_MARK_PATH}
        fillRule="evenodd"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="currentColor"
      />
    </Svg>
  );
}
