const { ago } = require('./index.js');


console.log('=== AgoTime Examples ===\n');




console.log('1. Using Date objects:');
console.log('   5 seconds ago:', ago(new Date(Date.now() - 5 * 1000)));
console.log('   30 seconds ago:', ago(new Date(Date.now() - 30 * 1000)));
console.log('   2 minutes ago:', ago(new Date(Date.now() - 2 * 60 * 1000)));
console.log('   45 minutes ago:', ago(new Date(Date.now() - 45 * 60 * 1000)));
console.log('   3 hours ago:', ago(new Date(Date.now() - 3 * 60 * 60 * 1000)));
console.log('   Yesterday:', ago(new Date(Date.now() - 24 * 60 * 60 * 1000)));
console.log('   3 days ago:', ago(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)));
console.log('   2 weeks ago:', ago(new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)));
console.log('   2 months ago:', ago(new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)));
console.log('   1 year ago:', ago(new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)));

console.log('\n2. Using timestamps (milliseconds):');
console.log('   Just now:', ago(Date.now() - 3 * 1000));
console.log('   1 minute ago:', ago(Date.now() - 60 * 1000));
console.log('   5 hours ago:', ago(Date.now() - 5 * 60 * 60 * 1000));

console.log('\n3. Using date strings:');
console.log('   Specific date:', ago('2024-12-01T10:00:00Z'));
console.log('   Another date:', ago('2024-01-01'));

console.log('\n4. Future dates:');
console.log('   In 5 seconds:', ago(new Date(Date.now() + 5 * 1000)));
console.log('   In 10 minutes:', ago(new Date(Date.now() + 10 * 60 * 1000)));
console.log('   In 2 hours:', ago(new Date(Date.now() + 2 * 60 * 60 * 1000)));
console.log('   In 1 day:', ago(new Date(Date.now() + 24 * 60 * 60 * 1000)));
console.log('   In 5 days:', ago(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)));
console.log('   In 2 weeks:', ago(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)));

console.log('\n5. Real-world usage examples:');
const commentDate = new Date('2024-12-02T15:30:00Z');
const postDate = new Date('2024-11-28T08:00:00Z');

console.log('   Comment posted:', ago(commentDate));
console.log('   Blog post published:', ago(postDate));

console.log('\n6. Edge cases:');
try {
  console.log('   Current time:', ago(new Date()));
} catch (e) {
  console.log('   Error:', e.message);
}

try {
  console.log('   Invalid input test: ago("invalid")');
  ago('invalid');
} catch (e) {
  console.log('   ✓ Caught error:', e.message);
}

console.log('\n=== All examples completed ===');
