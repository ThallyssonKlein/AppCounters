module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@app': './App',
          '@components': './src/components',
          '@context': './src/context',
          '@hooks': './src/hooks',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@services': './src/services',
          '@theme': './src/theme',
          '@utils': './src/utils',
          '@test-utils': './test-utils',
          '@app-types': './src/types',
        },
      },
    ],
  ],
};
