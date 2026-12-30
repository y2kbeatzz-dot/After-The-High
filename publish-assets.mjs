import { copyFileSync } from 'node:fs'
for (const asset of ['ath.css','ath.js']) copyFileSync('dist/'+asset,asset)
