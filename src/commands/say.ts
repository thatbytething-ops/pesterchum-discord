import { SlashCommandBuilder, ChatInputCommandInteraction, AttachmentBuilder } from "discord.js";
import db from "../../db";
import genImage from "../images";
import { CommandLibrary, Command } from "./commandLibrary";
import console from "node:console";

function sayCommand(library:CommandLibrary){

    library.registerCommand(
    new Command(
        new SlashCommandBuilder()
        .setName("msg")
        .setDescription("Send a message")
        .addStringOption(option=>option.setName("message").setDescription("text content").setRequired(true))
        ,async(interaction:ChatInputCommandInteraction)=>{


        const msgUser =interaction.user.id;
        const message=interaction.options.get("message",true).value??""
        console.log(message)
        try {
            const chumOrigin =db.prepare("select shortHandle,color from users where discord = ?").get(msgUser)
            
            await interaction.deferReply();

            const attachment=new AttachmentBuilder(Buffer.from(await genImage(`&&${chumOrigin.color}&&[${chumOrigin.shortHandle}]: ${message}`,"left")),{title:"pesterlog"});
            if (interaction.channel?.isSendable()){
                await interaction.channel.send({files:[attachment]})
            }
            await interaction.deleteReply();
        

        } catch (error) {
            await interaction.reply("Please register on pesterchum to proceed")
            console.log(error)
            return;
        }

        
          



}),
"msg")

}
export default sayCommand;