import { SlashCommandBuilder, ChatInputCommandInteraction, AttachmentBuilder } from "discord.js";
import db from "../../db";
import user from "../../user";
import { CommandLibrary, Command } from "./commandLibrary";
import genImage from "../images";

function pesterCommand(library:CommandLibrary){

    library.registerCommand(
    new Command(
        new SlashCommandBuilder()
        .setName("pester")
        .setDescription("Pester someone")
        .addUserOption(option=>option.setName("user").setDescription("what user to pester").setRequired(true))
        ,async(interaction:ChatInputCommandInteraction)=>{


        const msgUser =interaction.user.id;
        
        try {
            const chumOrigin =db.prepare("select shortHandle,chumHandle,color from users where discord = ?").get(msgUser)
            
            const destinyUser=interaction.options.getUser("user",true)?.id;
        console.log("Selected user ID:", destinyUser);
        try {
            const chumDestiny =db.prepare("select shortHandle,chumHandle,color from users where discord = ?").get(destinyUser)
            if(!chumDestiny){
                await interaction.reply("Chum not found");
                return;
            }
            console.log("msgUser:", msgUser);
console.log("chumOrigin:", chumOrigin);
console.log("chumDestiny:", chumDestiny);
const d=new Date();
const time= `${d.getHours()}:${d.getMinutes()}`
const baseColor='#a5a5a5';

const log =
  `&&${baseColor}&&-- ${chumOrigin.chumHandle} ` +
  `&&${chumOrigin.color}&&[${chumOrigin.shortHandle}] ` +
  `&&${baseColor}&&began pestering ${chumDestiny.chumHandle} ` +
  `&&${chumDestiny.color}&&[${chumDestiny.shortHandle}] ` +
  `&&${baseColor}&&at ${time}--`;
            console.log(log)
            const attachment=new AttachmentBuilder(Buffer.from(await genImage(log)),{title:"pesterlog.bmp"});

            if(interaction.channel?.isSendable()){
                await interaction.deferReply()
                await interaction.channel.send({files:[attachment]});
                await interaction.deleteReply();
                
            }else{
                await interaction.reply(`${baseColor}-- ${chumOrigin.chumHandle} [${chumOrigin.shortHandle}]${baseColor} began pestering ${chumDestiny.chumHandle}  [${chumDestiny.shortHandle}]${baseColor} --`)
            }
            
            return
        } catch (error) {
            await interaction.reply("Uncaught exception")
            console.log(error)
            return;
        }
          

        } catch (error) {
            await interaction.reply("Please register on pesterchum to proceed")
            console.log(error)
            return;
        }

        
          



}),
"pester")

}
export default pesterCommand;