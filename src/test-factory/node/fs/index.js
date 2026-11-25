import { writeFile } from "fs";

writeFile("./src/app/node/fs/log.text", "hello", (err, _data) => {
  if (!err) {
    console.log("Finish");
  }
});
