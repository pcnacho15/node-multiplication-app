import { yargsPlugin } from "./plugin/yargs.plugin";
import { ServerApp } from './presentation/server-app';


// const { b, l, s } = yargsPlugin;

// const headerMessage = `
// ----------------------------
//     Tabla del ${b}
// ----------------------------
// `;

(async () => {
    await main();
})();


async function main() {
    const { b, l, s, n, d } = yargsPlugin;
    ServerApp.run({ base: b, limit: l, show: s, fileName: n, fileDestination: d });

}