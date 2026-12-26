export const ROBOT_MARK = {
  x: 2,
  y: 1,
  width: 27,
  height: 25,
} as const;

export const ROBOT_MARK_VIEW_BOX = `${ROBOT_MARK.x} ${ROBOT_MARK.y} ${ROBOT_MARK.width} ${ROBOT_MARK.height}`;

export const ROBOT_MARK_PATH =
  "M18 10L23 2H27L22 10ZM5 9H25Q28 9 28 12V22L25 25H6Q3 25 3 22V12Q3 10 5 9ZM8 14V20H13V14ZM18 14V20H23V14Z";
