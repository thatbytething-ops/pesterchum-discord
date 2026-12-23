import * as PI from "pureimage"
import * as fs from "fs";
import console from "console";
import Stream, { Writable } from "stream";
import { buffer } from "stream/consumers";
const w=1080 ;const h=64
const image = PI.make(1080,64);
const ctx =image.getContext("2d");
const font = PI.registerFont("res/Courier Prime.ttf","courier")
font.loadSync()

let scale=23


ctx.font=scale+"px courier";

async function genImage(text:string,align?:string){
let split =text.split("&&");
let curr=0;
let flat=""
let x=0;let y=0;
split.forEach(e=>{
if (!e.startsWith("#")){
    flat+=e
}
})
if(align=="center"||!align){
x=(w-ctx.measureText(flat).width)/2

}if (align=='left'){
x=5
}if (align=="right"){

}

y=(h+scale)/2;
    ctx.clearRect(0, 0, 1080, 64);
    
/* ctx.fillStyle="#ffffff" */
/* ctx.fillStyle="#eee"
ctx.fillRect(0,0,1080,64) */

for (let i = 0; i < split.length; i++) {
    if (split[i].startsWith("#")){
        ctx.fillStyle=split[i]
        ctx.fillText(split[i+1],x,y);
    x+=ctx.measureText(split[i+1]).width
    }
    
}


const chunks:Buffer[]=[];
const stream = new Writable({
    write(chunk,encoding,callback){
        chunks.push(Buffer.from(chunk))
        callback()
    }
})
await PI.encodePNGToStream(image,stream);
return Buffer.concat(chunks);
}

export default genImage


genImage( `&&#808080&&-- magicalIncompetent &&#b6ffbb&&[MI] &&#808080&&began pestering frillyApparition &&#d5869d&&[FA] &&#808080&&at 22:30--`).then((a) => {
    fs.writeFileSync("a.png", a);
});