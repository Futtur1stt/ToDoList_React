/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'media-feature-range-notation': 'context',
    'no-descending-specificity': null,
    'property-no-deprecated': [
      true,
      {
        ignoreProperties: ['clip'],
      },
    ],
  },
}
