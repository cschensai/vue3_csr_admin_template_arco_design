import antfu from '@antfu/eslint-config'

export default antfu(
  {
    unocss: true,
    formatters: true,
  },
  {
    rules: {
      'vue/no-unused-vars': 'off',
      'vue/no-unused-expressions': 'off',
      'unused-imports/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'off',
      'no-console': 'off',
      'style/max-statements-per-line': 'off',
      'style/no-mixed-operators': 'off',
    },
  },
)
