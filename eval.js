/* eslint-disable no-console */
import { spawnSync } from 'node:child_process'

console.log('🧹 Removing node_modules...')
spawnSync('rm', ['-rf', 'node_modules'], { stdio: 'inherit' })

console.log('📦 Installing dependencies...')
spawnSync('npm', ['install'], { stdio: 'inherit' })

for (let i = 1; i <= 3; i++) {
  console.log('==============================')
  console.log(`▶️ Vitest Run #${i}`)
  console.log('==============================')

  const result = spawnSync('npx', ['vitest', 'run', '--project', 'storybook'], { stdio: 'inherit' })

  if (result.status === 0) {
    console.log(`✅ Vitest passed on run #${i}`)
  }
  else {
    console.log(`❌ Vitest failed on run #${i}`)
  }
}

console.log('\nAll runs completed.')
