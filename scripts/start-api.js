const { exec } = require("child_process")

console.log("Starting JSON Server on port 3001...")

const server = exec("json-server --watch db.json --port 3001", (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error}`)
    return
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`)
    return
  }
  console.log(`stdout: ${stdout}`)
})

server.stdout.on("data", (data) => {
  console.log(data)
})

server.stderr.on("data", (data) => {
  console.error(data)
})

console.log("JSON Server started! Available endpoints:")
console.log("GET    /books")
console.log("GET    /books/:id")
console.log("POST   /books")
console.log("PUT    /books/:id")
console.log("DELETE /books/:id")
console.log("\nAPI running at: http://localhost:3001")
