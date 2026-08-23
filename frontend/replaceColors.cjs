const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules')) {
        results = results.concat(walk(file));
      }
    } else {
      if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));

let replacedCount = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Replace tailwind blue colors with teal
  content = content.replace(/blue-50/g, 'teal-50');
  content = content.replace(/blue-100/g, 'teal-100');
  content = content.replace(/blue-200/g, 'teal-200');
  content = content.replace(/blue-300/g, 'teal-300');
  content = content.replace(/blue-400/g, 'teal-400');
  content = content.replace(/blue-500/g, 'teal-500');
  content = content.replace(/blue-600/g, 'teal-600');
  content = content.replace(/blue-700/g, 'teal-700');
  content = content.replace(/blue-800/g, 'teal-800');
  content = content.replace(/blue-900/g, 'teal-900');

  // Replace custom dark blue hex codes with slate-900 hex codes
  content = content.replace(/#1b2b5a/gi, '#0f172a');
  content = content.replace(/#1c2c5c/gi, '#0f172a');

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    replacedCount++;
  }
});

console.log(`Replaced colors in ${replacedCount} files.`);
