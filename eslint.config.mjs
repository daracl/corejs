// ESLint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다.
// 코드 포맷도 ESLint(@stylistic) 가 맡는다(Prettier 미사용). 값은 src 의 기존 코드에 맞췄다.
import daracl from '@daracl/lint-config/eslint';
import globals from '@daracl/lint-config/globals';

export default daracl(
  {
    vue: false,
    html: false,
    autoImport: false,
    ignores: ['docs/**', 'docCss/**', 'public/**', 'examples/**', 'style/**', 'test-results/**', 'api/**/*.d.ts', '.claude/**'],
    browser: ['src/**', 'test/**'],
    node: ['*.{js,mjs,cjs,ts,mts,cts}', 'scripts/**', 'api/**', 'test/**'],
    // 2칸, 큰따옴표, 세미콜론(기본값)
    format: {
      commaDangle: 'always-multiline',
      arrowParens: true,
      quoteProps: 'as-needed',
    },
  },
  // 큰따옴표가 들어 있는 문자열(HTML 조각 등)은 작은따옴표로 쓴다
  {
    rules: {
      '@stylistic/quotes': ['error', 'double', { avoidEscape: true }],
      // `if (x) { a(); return; }` 같은 한 줄 블록을 소스와 스크립트 전반에서 쓴다
      '@stylistic/max-statements-per-line': 'off',
    },
  },
  // 설정 파일과 빌드 · 검증 스크립트는 작은따옴표로 작성돼 있다
  {
    files: ['*.{js,mjs,cjs}', 'scripts/**'],
    rules: { '@stylistic/quotes': ['error', 'single', { avoidEscape: true }] },
  },
  {
    files: ['test/**'],
    languageOptions: { globals: globals.jest },
    // 테스트는 유틸의 경계 입력을 일부러 만든다: new String(), NaN !== NaN, 프로토타입 확장, 값 없는 변수, 문자열 안의 ${}, 실행 시점 require()
    rules: {
      'no-new-wrappers': 'off',
      'no-extend-native': 'off',
      'no-self-compare': 'off',
      'no-template-curly-in-string': 'off',
      'no-unassigned-vars': 'off',
      'unused-imports/no-unused-vars': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-this-alias': 'off',
    },
  },
  // 제어 문자를 지우는 정규식(URL 정리)은 의도한 것이다
  {
    files: ['src/Loading.ts', 'src/utils/dom.ts'],
    rules: { 'no-control-regex': 'off' },
  },
  // 기존 코드에 남아 있는 항목: 동작이 바뀔 수 있어 자동으로 고치지 않고 경고로 둔다. 고친 뒤 이 블록을 지운다
  {
    files: ['src/**/*.ts'],
    rules: {
      eqeqeq: ['warn', 'smart'],
      'array-callback-return': 'warn',
      'unused-imports/no-unused-vars': ['warn', { args: 'after-used', argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none', ignoreRestSiblings: true }],
    },
  },
  // CommonJS 로 작성한 설정 파일
  {
    files: ['jest.config.js'],
    languageOptions: { sourceType: 'commonjs' },
  },
);
