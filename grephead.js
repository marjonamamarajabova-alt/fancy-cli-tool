const { grep } = require('./commands/grep');
const { head } = require('./commands/head');

function grephead(filePath, keyword, n){
  const matches = grep(filePath, keyword);
  return matches.slice(0, n);
}
if (require.main === module) {
  const filePath = process.argv[2];
  const keyword = process.argv[3];
  const n = parseInt(process.argv[4]) || 5;

  if (!filePath || !keyword) {
    console.log('Usage: node grephead.js <file> <keyword> <N>');
    process.exit(1);
  }
  const result = grephead(filePath, keyword, n);

  if (result.length === 0) {
    console.log(`No lines found containing "${keyword}"`);
  } else {
    console.log(result.join('\n'));
  }
}

module.exports = { grephead };

