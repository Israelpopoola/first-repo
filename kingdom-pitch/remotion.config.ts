import {Config} from '@remotion/cli/config';
import fs from 'node:fs';

// Use a locally installed Chrome Headless Shell if one is present (e.g. cloud
// containers); otherwise Remotion downloads its own.
const LOCAL_SHELL =
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
if (fs.existsSync(LOCAL_SHELL)) {
  Config.setBrowserExecutable(LOCAL_SHELL);
}

Config.setVideoImageFormat('png');
Config.setCodec('h264');
Config.setCrf(14);
Config.setPixelFormat('yuv420p');
Config.setConcurrency(4);
