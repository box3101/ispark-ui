// 첫 화면에서 골라볼 테마 색. 값은 Theming 문서가 안내하는 CSS 변수 그대로다.
// 모두 흰 글자와 4.5:1 이상 대비된다.
const make = (name: string, main: string, hover: string, dark: string, darkHover: string, rgb: string, bg: string) => ({
  name,
  color: main,
  vars: {
    '--color-primary': main,
    '--color-primary-hover': hover,
    '--color-primary-dark': dark,
    '--color-primary-dark-hover': darkHover,
    '--color-primary-rgb': rgb,
    '--color-primary-bg': bg,
  } as Record<string, string>,
})

export const themes = [
  make('파랑', '#3c69db', '#1d4ed8', '#2b43a2', '#1d3589', '60, 105, 219', '#dee9fb'),
  make('초록', '#0f7a5c', '#0b634a', '#0a5540', '#07402f', '15, 122, 92', '#dcf1ea'),
  make('보라', '#6b4fd0', '#573cbb', '#4a329f', '#3a267f', '107, 79, 208', '#e9e4fa'),
  make('먹색', '#343a46', '#252a34', '#1f232b', '#14171d', '52, 58, 70', '#e6e8ec'),
]
