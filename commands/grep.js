const fs = require('fs');

function grep(filePath, keyword) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  return lines.filter(line => line.includes(keyword));
}
if (require.main === module) {
  const filePath = process.argv[2];
  const keyword = process.argv[3];
  const result = grep(filePath, keyword);
  console.log(result.join('\n'));
}
module.exports = { grep };

