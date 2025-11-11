import { unified } from 'unified';
import parse from 'uniorg-parse';
import { promises as fs } from 'fs';

const processor = unified().use(parse);

//Parse org file to javascript object
async function orgToAstJSON(filePath: string) {
  const data = await fs.readFile(filePath, 'utf8');
  const ast = processor.parse(data);
  return JSON.stringify(ast, null, 2);
}

const jsonAst = await orgToAstJSON('/home/jferrara/org/todo.org');
console.log(jsonAst);
