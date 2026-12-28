const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
process.chdir(__dirname)
if (fs.existsSync('Kelompok4 tabdesk.twbx') || fs.existsSync('Kelompok_4_Clean_Output_ETL_UAS_DW.csv')) {
  execFileSync('python',['src/data.py'],{stdio:'inherit'})
} else {
  const data = fs.readFileSync('site/data.js','utf8').trim().match(/^const records = (\[.*\]);$/)
  const rows = data && JSON.parse(data[1])
  if (rows?.length !== 15493 || rows.reduce((sum,row)=>sum+row[4],0) !== 808958)
    throw Error('Data situs tidak cocok dengan laporan.')
  console.log('TWBX dan CSV tidak tersedia. Memakai site/data.js (15.493 catatan, 8.089,58 juta unit).')
}
function compiler() {
  try { return require('typescript') } catch {
    const base = 'C:/Program Files/Microsoft VS Code'
    if (fs.existsSync(base)) {
      for (const version of fs.readdirSync(base)) {
        const path = base+'/'+version+'/resources/app/extensions/node_modules/typescript/lib/typescript.js'
        if(fs.existsSync(path)) return require(path)
      }
    }
    throw Error('TypeScript 6 diperlukan untuk membangun ulang situs.')
  }
}
const ts = compiler()
const config = ts.parseJsonConfigFileContent(require('./tsconfig.json'),ts.sys,__dirname)
const program = ts.createProgram(config.fileNames,config.options)
const problems = [...config.errors,...ts.getPreEmitDiagnostics(program)]
if(problems.length)throw Error(ts.formatDiagnosticsWithColorAndContext(problems,ts.createCompilerHost(config.options)))
if(program.emit().emitSkipped)throw Error('Gagal menulis site/app.js')
console.log('TypeScript '+ts.version+' OK')
