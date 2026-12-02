import * as migration_20261129_150749 from './20261129_150749';
import * as migration_20261202_181712_20261202_landing from './20261202_181712_20261202_landing';
import * as migration_20261202_181826_20261202_blog_settings from './20261202_181826_20261202_blog_settings';
import * as migration_20261202_182952_20261202_cloud_label from './20261202_182952_20261202_cloud_label';
import * as migration_20261202_185222_hero_screenshot_and_list_headers from './20261202_185222_hero_screenshot_and_list_headers';

export const migrations = [
  {
    up: migration_20261129_150749.up,
    down: migration_20261129_150749.down,
    name: '20261129_150749',
  },
  {
    up: migration_20261202_181712_20261202_landing.up,
    down: migration_20261202_181712_20261202_landing.down,
    name: '20261202_181712_20261202_landing',
  },
  {
    up: migration_20261202_181826_20261202_blog_settings.up,
    down: migration_20261202_181826_20261202_blog_settings.down,
    name: '20261202_181826_20261202_blog_settings',
  },
  {
    up: migration_20261202_182952_20261202_cloud_label.up,
    down: migration_20261202_182952_20261202_cloud_label.down,
    name: '20261202_182952_20261202_cloud_label',
  },
  {
    up: migration_20261202_185222_hero_screenshot_and_list_headers.up,
    down: migration_20261202_185222_hero_screenshot_and_list_headers.down,
    name: '20261202_185222_hero_screenshot_and_list_headers'
  },
];
