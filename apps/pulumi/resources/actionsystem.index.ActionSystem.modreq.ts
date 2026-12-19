import * as actionsystem from '@sargonpiraev/shared/pulumi-actionsystem'

export const system = new actionsystem.ActionSystem('modreq', {
  name: 'modreq',
  category: 'work',
  github: {
    owner: 'sargonpiraev',
    repository: 'modreq',
  },
  task: {
    provider: 'google-tasks',
    kind: 'task-list',
    mode: 'create',
  },
})
