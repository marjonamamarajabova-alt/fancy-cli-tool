# fancy-cli-toolbar

## Section 1 - Command RTCSessionDescription

**What my tool does:**
`grephead.js` combines `grep` and `head` into one "fancy" command. It searches a file for lines containing a keyword, then returns only the first N matching lines - useful for quickly scanning a large log file without seeing every single match. 

**How to run it:**
node grephead.js <file> <keyword> <N>

Example:
node grephead.js sample.log ERROR 2

**What commands it combines:**
-`grep` (commands/grep.js) - filters lines containing a keyword
-`head` (commands/head.js) - takes the first N items from a list

