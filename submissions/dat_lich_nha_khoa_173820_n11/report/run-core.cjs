// Node 24. Run from submission root. Creates a fresh cluster; never accepts a DB URL.
const {spawnSync}=require('node:child_process')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),net=require('node:net')
const {randomBytes}=require('node:crypto')
const exe=process.platform==='win32'?'.exe':''
const cwd=path.resolve(__dirname,'../src')
function run(file,args,env={}) {
 const result=spawnSync(file,args,{cwd,windowsHide:true,stdio:file.includes('pg_ctl')?'ignore':'pipe',encoding:'utf8',timeout:100000,env:{...process.env,...env}})
 if(result.error)throw result.error
 if(result.status!==0)throw Error((result.stderr||result.stdout||'process error').slice(-900))
 return result.stdout
}
async function test(){
 const started=Date.now()
 const server=net.createServer()
 await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok))
 const port=server.address().port
 await new Promise(ok=>server.close(ok))
 const bin=process.env.N11_PG_BIN || path.join(__dirname,'node_modules/@embedded-postgres/windows-x64/native/bin')
 const pg=name=>path.join(bin,name+exe)
 const tools=path.join(__dirname,'node_modules')
 const version=run(pg('postgres'),['--version']).trim()
 require.resolve('pg',{paths:[__dirname]})
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'n11-only-'))
 const db=path.join(tmp,'data'),pw=path.join(tmp,'pw')
 const secret=randomBytes(32).toString('hex')
 let active=false
 try{
  console.log(new Date().toISOString(),process.version,version,'127.0.0.1 only')
  fs.writeFileSync(pw,secret+'\n',{mode:0o600})
  run(pg('initdb'),['-D',db,'-U','postgres','-E','UTF8','--locale=C','--auth=scram-sha-256','--pwfile='+pw])
  fs.unlinkSync(pw)
  fs.appendFileSync(path.join(db,'postgresql.conf'),"\nlisten_addresses = '127.0.0.1'\nport = "+port+"\nunix_socket_directories = ''\n")
  try{run(pg('pg_ctl'),['-D',db,'-l',path.join(tmp,'server.log'),'-w','-t','20','start'])}
  catch(e){if(fs.existsSync(path.join(tmp,'server.log')))console.error(fs.readFileSync(path.join(tmp,'server.log'),'utf8').slice(-640));throw e}
  active=true
  const env={PGPASSWORD:secret,NODE_PATH:tools+path.delimiter+(process.env.NODE_PATH||''),N11_LOCAL_PORT:String(port),N11_DISPOSABLE:'YES',PGSSLMODE:'disable'}
  const code=run(process.execPath,[path.join(__dirname,'evidence/verify_db.cjs')],env)
  console.log(code)
  const passes=code.split(/\r?\n/).filter(l=>l.startsWith('PASS ')).length
  if(passes!==11)throw Error('Unexpected DB output: '+passes)
  console.log('PASS 11/11 SQL assertion groups. '+(Date.now()-started)+' ms incl. initdb and startup.')
 } finally {
  if(active)run(pg('pg_ctl'),['-D',db,'-m','fast','-w','stop'])
  if(!fs.existsSync(path.join(db,'postmaster.pid')) && path.dirname(tmp)===path.resolve(os.tmpdir()) && path.basename(tmp).startsWith('n11-only-'))fs.rmSync(tmp,{recursive:true,force:true})
 }
}
test().catch(e=>{console.error(e.message);process.exitCode=1})


