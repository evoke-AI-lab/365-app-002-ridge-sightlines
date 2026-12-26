import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: '#app > header.mast',
    guide: 'w:learn',
    demo: 'w:stage',
    nav: ['d:locate', 'd:out'],
    undo: 'd:undo',
    redo: 'd:redo',
    files: [
      {
        action: 'd:out',
        caption: dd365Files.main_primary_1,
      },
      {
        action: 'd:files',
        caption: dd365Files.main_primary_2,
      },
    ],
    save: 'd:files>d:save',
    open: 'd:files>d:read',
  },
}
