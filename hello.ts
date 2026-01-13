import { log } from "./lib/log";



log.info("TypeScript hello started", { day: 1 });

const msg: string = "Hello World from TypeScript!";
console.log(msg);

log.info("TypeScript hello finished");
