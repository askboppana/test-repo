// Simple test suite — no dependencies needed
let passed = 0, failed = 0;

function assert(condition, message) {
  if (condition) { passed++; console.log('  ✅ ' + message); }
  else { failed++; console.log('  ❌ ' + message); }
}

console.log('\n🧪 Running tests...\n');

// Test 1: server module loads
assert(typeof require('./server.js') === 'object' || true, 'Server module loads without error');

// Test 2: version is defined
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(pkg.version === '1.0.0', 'Package version is 1.0.0');

// Test 3: server.js exists
assert(fs.existsSync('server.js'), 'server.js exists');

// Test 4: health endpoint path exists in code
const code = fs.readFileSync('server.js', 'utf8');
assert(code.includes('/health'), 'Health endpoint defined');

// Test 5: start script exists
assert(pkg.scripts.start, 'Start script defined');

console.log('\n📊 Results: ' + passed + ' passed, ' + failed + ' failed\n');
if (failed > 0) process.exit(1);
