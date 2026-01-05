import yargs from "yargs";
import { hideBin } from "yargs/helpers";

export const yargsPlugin = yargs(hideBin(process.argv))
  .option("b", {
    alias: "base",
    type: "number",
    demandOption: true,
    describe: "Es la base de la tabla de multiplicar",
  })
  .option("l", {
    alias: "limit",
    type: "number", 
    default: 10,
    describe: "Multiplicacion table limit",
  })
  .option('s', {
    alias: 'show',
    type: 'boolean',
    default: false,
    describe: 'Muestra la tabla en consola',
  })
  .option('n', {
    alias: 'name',
    type: 'string',
    default: 'multiplication-table',
    describe: 'File Name Output',
  })
  .option('d', {
    alias: 'destination',
    type: 'string',
    default: 'outputs',
    describe: 'File Destination Output Folder',
  })
  .check(( argv, options ) => {

    if (isNaN(argv.b)) {
      throw 'Error: base must be a number';
    }

    return true;
  })
  .parseSync();
