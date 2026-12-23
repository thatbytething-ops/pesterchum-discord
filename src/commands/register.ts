import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import db from "../../db";
import user from "../../user";
import { CommandLibrary, Command } from "./commandLibrary";

function registerCommand(library:CommandLibrary){
    library.registerCommand(
    new Command(
        new SlashCommandBuilder()
        .setName("register")
        .setDescription("Register into Pesterchum")
        .addStringOption(option=>option.setName("chum_handle").setDescription("This is what people will call you, use a standart Pesterchum username format.").setRequired(true))
        .addStringOption(option=>option.setName("color").setDescription("This will be your accounts unique color, use hex color codes. Example :#32e250").setRequired(true))
        
        ,async(interaction:ChatInputCommandInteraction)=>{


        const msgUser =interaction.user.id


        const exists =db.prepare("select 1 from users where discord = ?").get(msgUser);
        if (exists){
            await interaction.reply("your account has already been registered");
            return;
        }
        let res =user.register(msgUser,interaction.options.getString("chum_handle")??"",interaction.options.getString("color")??"");
        if (res===0){
            await interaction.reply("Chum registered succesfully!")
        }else if (res===-1){
            await interaction.reply("That chumhandle is invalid, please use the standart pesterchum userName format.")
            //invalid handle
        } else if (res===-2){
            await interaction.reply('That color is invalid, please use a hex color format started by a "#" .')
            //invalid color
        }else if (res===-3){
            await interaction.reply("That chumhandle is already in use choose another one.")
            //claimed username
        } else{
            await interaction.reply("Uncaught exception")
            //error
        }

}),
"register")
}

export default registerCommand