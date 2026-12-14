// RailPrep for Google Apps Script. Web app access must be Only myself.
// No external requests or Drive scopes are needed. Saves are per user.
function doGet(){
  return HtmlService.createHtmlOutput(dashboardHtml_())
    .setTitle('RailPrep | RRB NTPC Graduate')
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}
function readStudy(){
  var all=PropertiesService.getUserProperties().getProperties();
  var head=JSON.parse(all['rp.head']||'null');
  if(!head) return {version:0,data:null};
  var chunks=[];
  for(var i=0;i<head.count;i++) chunks.push(all[head.prefix+i]);
  var gzip=Utilities.newBlob(Utilities.base64Decode(chunks.join('')),'application/x-gzip');
  return {version:head.version,data:JSON.parse(Utilities.ungzip(gzip).getDataAsString('UTF-8'))};
}
function saveStudy(input){
  if(!input||!input.data||!input.data.stages||!Number.isSafeInteger(input.version)) throw Error('Invalid study record');
  var lock=LockService.getUserLock();
  lock.waitLock(12000);
  try{
    var props=PropertiesService.getUserProperties();
    var old=JSON.parse(props.getProperty('rp.head')||'{"version":0,"count":0}');
    if(old.version!==input.version)return {conflict:true};
    var content=Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(input.data),'application/json')).getBytes());
    if(content.length>225000) throw Error('Backup required');
    var v=old.version+1, prefix='rp.'+(v%2)+'.', pieces=content.match(/.{1,7600}/g);
    var updates={};
    pieces.forEach(function(p,i){updates[prefix+i]=p});
    props.setProperties(updates);
    props.setProperty('rp.head',JSON.stringify({version:v,count:pieces.length,prefix:prefix}));
    for(var i=0;i<old.count;i++)props.deleteProperty(old.prefix+i);
    return {version:v};
  }finally{lock.releaseLock()}
}
