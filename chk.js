const fs = require("fs");
const js = fs.readFileSync("veltrix-app/public/js/app.js","utf8");
// Try to find exact syntax error location by parsing chunks
const lines = js.split("\n");
for(let i = 0; i < lines.length; i++) {
  try {
    new (require("vm").Script)(lines.slice(0, i+1).join("\n"));
  } catch(e) {
    if(e.message !== "Unexpected end of input") {
      console.log("Error at line " + (i+1) + ": " + e.message);
      console.log("Content: " + lines[i]);
      break;
    }
  }
}
