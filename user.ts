import db from "./db";
import crypto from "node:crypto"
import { SqliteError } from "better-sqlite3";
function register(discord:string,chumHandle:string,color:string){
const handleReg=/^[a-z][a-z]*[A-Z][a-z]*$/;
if (!handleReg.test(chumHandle)){
    return -1;
}
const colorReg =/^(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})$/;
if (!colorReg.test(color)){
    return -2;
}
let shortHandle=chumHandle.charAt(0).toUpperCase();

for (let i=0;i<chumHandle.length;i++){
let c=chumHandle.charAt(i);
if (c===c.toUpperCase()){
    shortHandle=shortHandle.concat(c);
}


}
try {
    db.prepare("insert into users (discord,chumHandle,shortHandle,color) values (?,?,?,?)").run(discord,chumHandle,shortHandle,color);
    console.log(`registered user`)
    return 0;
} catch (error) {
    if (error instanceof SqliteError){
        console.log(error.code)
    if (error.code=='SQLITE_CONSTRAINT_UNIQUE'){
        return -3;
    }
    }
}

}
export default {register};