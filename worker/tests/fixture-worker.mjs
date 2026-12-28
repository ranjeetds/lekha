// Existing domain fixtures specify a profile name, without a database of accounts.
// Give each such fixture a mocked SQL session. Production never imports this module.
// Authentication, ownership and logout tests use the unmodified Worker directly.
import worker from '../src/index.js';
export default {fetch(request,env){
  const label=request.headers.get('x-buddy-key');
  if(!label||label.startsWith('demo:')||request.headers.has('cookie'))return worker.fetch(request,env);
  const db=Object.create(env.DB);
  db.prepare=sql=>sql.includes('FROM sessions s JOIN users u')?
    {bind:()=>({first:async()=>({id:label.replace(/^user:/,''),name:'Fixture',email:'fixture@example.org',expires_at:'2099-01-01T00:00:00Z'})})}:env.DB.prepare(sql);
  const h=new Headers(request.headers);h.set('cookie','lekha_session=fixture');
  return worker.fetch(new Request(request,{headers:h}),{...env,DB:db});
}};
