const fs = require('node:fs')
const path = require('node:path')
const music = require('../src/music.js')
const dir = path.resolve(__dirname, '../dist')

fs.mkdirSync(dir, { recursive: true })
const song = music.render(music.pattern(), Array(6).fill(true), 82, true)
fs.writeFileSync(path.join(dir, '给夜航者的歌.wav'), Buffer.from(song))
console.log('Wrote dist/给夜航者的歌.wav')
