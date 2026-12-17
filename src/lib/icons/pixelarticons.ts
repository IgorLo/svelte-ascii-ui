// Pixelarticons, MIT © 2019 Gerrit Halfmann. See LICENSE-Pixelarticons.txt.
// Original paths, limited to the six icons used by this library.
const basePaths = {
  plus: 'M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z',
  minus: 'M4 11h16v2H4z',
  'chevron-down': 'M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z',
  close: 'M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z',
  refresh: 'M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z',
  info: 'M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-9 5h2V7h-2zm0 8h2v-6h-2z',
} as const;

// Original editor artwork on a 12 px grid, separate from the licensed paths.
const editorPaths = {
  bold: 'M2 1h6v1h2v3H9v2h1v3H8v1H2zM4 3v2h4V3zm0 4v2h4V7z',
  italic: 'M5 1h6v2H9v2H8v2H7v2h1v2H2V9h2V7h1V5h1V3H5z',
  heading: 'M0 2h2v3h3V2h2v8H5V7H2v3H0zm8 3h4v3h-1v1h-1v1h2v1H8V9h1V8h1V6H8z',
  blockquote: 'M1 3h4v5H4v1H3v1H1V8h1V7H1zm6 0h4v5h-1v1H9v1H7V8h1V7H7z',
  list: 'M1 1h2v2H1zm4 0h6v2H5zM1 5h2v2H1zm4 0h6v2H5zM1 9h2v2H1zm4 0h6v2H5z',
  orderedList: 'M1 0h1v4H1zM0 1h1v1H0zm0 5h3v2H2v1H1v1h2v1H0V9h1V8h1V7H0zm5-5h7v2H5zm0 6h7v2H5z',
  link: 'M6 0h5v1h1v5h-1v1H9V5h1V2H7v1H5V1h1zM1 5h2v2H2v3h3V9h2v2H6v1H1v-1H0V6h1zM3 7h1V6h1V5h1V4h1V3h2v2H8v1H7v1H6v1H5v1H3z',
  pic: 'M0 1h12v10H0zm1 1v7h1V8h1V7h1V6h1v1h1v1h1V7h1V6h1v1h1v1h1V2zm2 1h2v2H3z',
  undo: 'M1 4h1V3h1V2h2v2H4v1h5v1h2v1h1v4h-2V8H9V7H4v1h1v2H3V9H2V8H1V7H0V5h1z',
  expand: 'M0 0h5v2H2v3H0zm7 0h5v5h-2V2H7zM0 7h2v3h3v2H0zm10 0h2v5H7v-2h3z',
  trash: 'M4 0h4v1h3v2H1V1h3zM2 4h8v7H2zm2 1v5h1V5zm3 0v5h1V5z',
  eye: 'M0 5h1V4h1V3h2V2h4v1h2v1h1v1h1v2h-1v1h-1v1H8v1H4V9H2V8H1V7H0zm2 0v2h1v1h6V7h1V5H9V4H3v1zm3 0h2v2H5z',
  folder: 'M0 2h5v1h7v8H0zm1 2v6h10V4z',
  up: 'M5 1h2v1h1v1h1v1h1v2H8V5H7v6H5V5H4v1H2V4h1V3h1V2h1z',
  grip: 'M3 1h2v2H3zm4 0h2v2H7zM3 5h2v2H3zm4 0h2v2H7zM3 9h2v2H3zm4 0h2v2H7z',
} as const;
export const iconPaths = { ...basePaths, ...editorPaths,
  message: 'M2 1h12v1h1v1h1v8h-1v1h-1v1H7v1H5v1H2v-3H1v-1H0V3h1V2h1zM2 3v8h2v2h1v-1h1v-1h8V3zM4 6h2v2H4zM7 6h2v2H7zM10 6h2v2h-2z',
  reply: 'M6 2h2v4h4v2h2v2h1v4h-2v-2h-2v-2H8v4H6v-2H4v-2H2V8H0V6h2V5h2V4h2z', redo: editorPaths.undo, down: editorPaths.up };
export function isEditorIcon(name: IconName) { return !Object.hasOwn(basePaths, name); }
export type IconName = keyof typeof iconPaths;
