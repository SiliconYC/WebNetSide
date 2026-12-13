// Local-only build. No executable input from the page or dynamic package installs.
async function load(){
  importScripts('./pyodide.js')
  const py=await loadPyodide()
  if(py.version!=='0.26.4')throw Error('runtime')
  const files=['contracts.py','mechanism.py','emission.py','simulation.py','session.py','scenarios.json']
  await Promise.all(files.map(async name=>{
    const file=await fetch(name)
    if(!file.ok)throw Error(name)
    py.FS.writeFile(name,await file.text())
  }))
  py.runPython('import session, json\nsession.configs=json.load(open("scenarios.json"))')
  return py
}
const ready=load()
let serial=0
onmessage=async e=>{
  try{
    if(e.data.seq!==++serial)throw Error('sequence')
    const py=await ready
    py.globals.set('message_json',JSON.stringify(e.data))
    postMessage({seq:serial,state:JSON.parse(py.runPython('session.handle(message_json)'))})
  }catch(err){postMessage({error:String(err)})}
}
