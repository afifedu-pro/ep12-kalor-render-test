import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Render 3D Three.js butuh WebGL — di runner GitHub dipakai Chrome
// bawaan Remotion (Headless Shell) dengan renderer ANGLE + SwiftShader.
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(1);
Config.setChromiumFlags({
  'use-gl': 'angle',
  'use-angle': 'swiftshader',
  'enable-unsafe-swiftshader': true,
  'disable-dev-shm-usage': true,
});
