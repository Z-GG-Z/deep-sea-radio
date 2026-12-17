// Run from any directory. Only generated files in work/ and dist/ are replaced.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
process.chdir(path.resolve(__dirname, '..'))
const run = (exe, args) => execFileSync(exe, args, {stdio:'inherit', windowsHide:true})
const node = (...args) => run(process.execPath, args)
const ffmpeg = (...args) => run('ffmpeg', ['-hide_banner','-loglevel','error','-y',...args])

for(const folder of ['work','dist']) fs.mkdirSync(folder, {recursive:true})
node('build.cjs')
node('video/score.cjs')
ffmpeg('-f','f32le','-ar','44100','-ac','2','-i','work/mix.raw',
  '-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar','48000','-ac','2','-c:a','pcm_s24le','work/short.wav')
node('scripts/browser.cjs','shoot')
node('scripts/browser.cjs','film','render')
const filter = 'scale=1080:1920:flags=accurate_rnd+full_chroma_int:in_color_matrix=bt601:out_color_matrix=bt709:in_range=pc:out_range=tv,format=yuv420p,setsar=1'
ffmpeg('-framerate','30','-start_number','0','-i','work/frames/%04d.jpg',
  '-i','work/short.wav','-map','0:v','-map','1:a','-vf',filter,
  '-c:v','libx264','-preset','medium','-profile:v','high','-level','4.1',
  '-crf','16.8','-maxrate','18M','-bufsize','32M','-g','60','-r','30',
  '-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-color_range','tv',
  '-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-movflags','+faststart',
  '-metadata','title=AI 实验 001 · 只剩 17% 额度，我让 AI 自己出题',
  '-metadata','comment=深海电台 | 游戏实录、程序动画与 AI 辅助创作 | 原创曲 给夜航者的歌',
  'dist/deep-sea-radio.mp4')
fs.copyFileSync('work/cover.jpg','dist/cover.jpg')
console.log('Wrote dist/deep-sea-radio.mp4 and dist/cover.jpg')
