// The owc theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in owc.settings.json and the generated owc.settings.ts;
// change them with `astryx experimental theme editor set owc ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {owcSettings} from './owc.settings';

export const owcTheme = defineTheme({
  extends: owcSettings,
  name: 'owc',
});
