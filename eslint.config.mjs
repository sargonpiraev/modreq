import project from '@sargonpiraev/shared/eslint-config/project'

export default [
  {
    ignores: [
      'apps/pulumi/**',
      '**/build/**',
      '**/.output/**',
      '**/storybook-static/**',
      '**/.next/**',
      '**/playwright-report/**',
      '**/test-results/**',
      '**/coverage/**',
      'lefthook.yml',
      'package.json',
      'project.json',
    ],
  },
  ...project,
]
