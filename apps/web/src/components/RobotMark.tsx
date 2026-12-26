import { ROBOT_MARK_PATH, ROBOT_MARK_VIEW_BOX } from "@t3tools/shared/robotMark";
import type { SVGProps } from "react";

export function RobotMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox={ROBOT_MARK_VIEW_BOX} xmlns="http://www.w3.org/2000/svg">
      <path d={ROBOT_MARK_PATH} fillRule="evenodd" fill="currentColor" />
    </svg>
  );
}
