const fs = require('fs');

function head(filePath, n) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  return lines.slice(0, n);
}

if (require.main === module) {
  const filePath = process.argv[2];
  const n = parseInt(process.argv[3]) || 10;
  const result = head(filePath, n);
  console.log(result.join('\n'));
}
module.exports = { head };

