const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const file = path.join(dataDir, 'db.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

function load(){
  if(!fs.existsSync(file)){
    const init = { users: [], posts: [], comments: [] };
    fs.writeFileSync(file, JSON.stringify(init, null, 2));
    return init;
  }
  try{
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }catch(e){
    const init = { users: [], posts: [], comments: [] };
    fs.writeFileSync(file, JSON.stringify(init, null, 2));
    return init;
  }
}

function save(db){
  fs.writeFileSync(file, JSON.stringify(db, null, 2));
}

function all(collection){
  const db = load();
  return db[collection] || [];
}

function insert(collection, item){
  const db = load();
  const arr = db[collection] || [];
  const id = (arr.length ? arr[arr.length-1].id : 0) + 1;
  const now = new Date().toISOString();
  const record = Object.assign({ id, created_at: now }, item);
  arr.push(record);
  db[collection] = arr;
  save(db);
  return record;
}

function find(collection, predicate){
  const arr = all(collection);
  return arr.find(predicate);
}

module.exports = { all, insert, find };
