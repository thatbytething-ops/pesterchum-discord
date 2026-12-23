import db from "./db";
import crypto from "node:crypto";
import user from "./user";
import "dotenv/config"

import {AttachmentBuilder, ChatInputCommandInteraction, Client,Events,GatewayIntentBits, SlashCommandBuilder, User} from "discord.js"
import { Command, CommandLibrary } from "./src/commands/commandLibrary";
import registerCommand from "./src/commands/register";
import pesterCommand from "./src/commands/pester";
import sayCommand from "./src/commands/say";
import console, { log } from "node:console";
import genImage from "./src/images";

const client = new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent]});
const library = new CommandLibrary();


library.registerCommand(new Command(new SlashCommandBuilder().setName("ping").setDescription("pong"),async(interaction:ChatInputCommandInteraction)=>{
await interaction.reply("pong")
}),"ping")




registerCommand(library);
pesterCommand(library)
//sayCommand(library);

library.implementCommands()
client.once(Events.ClientReady,(readyClient)=>{
    console.log(`${readyClient.user.tag}`)
})


client.on(Events.InteractionCreate,stream=>{
    //console.log(stream)
})

client.on('interactionCreate',async interaction =>{
    if (!interaction||!interaction.isChatInputCommand())return;
    const command = library.commands.get(interaction.commandName)

    if (!command) return;

    await command.execute(interaction);  
})

client.on('messageCreate',async interaction=>{
    if(interaction.content){
        


        
        if (interaction.content.startsWith('p:')&&interaction.channel.isSendable()){
            let messages=await interaction.channel.messages.fetch({limit:100});
        let filter=((await messages).filter(m=>m.content.startsWith("*Accesibility Log*"))).first();
        if (!filter){
            filter= await interaction.channel.send("*Accesibility Log*")
            
        }


            const text= interaction.content.substring(2);
            try {
                const author=db.prepare("select color,shortHandle from users where discord = ?").get(interaction.author.id);
            if (!author){
                await interaction.reply("Please register into pesterchum to be able to use the pesterlog")
            }
            const attachment=new AttachmentBuilder(Buffer.from(await genImage(`&&${author.color}&&[${author.shortHandle}]:${text}`,"left")),{title:"pesterlog.bmp"});
           await interaction.delete()
            await interaction.channel.send({files:[attachment]})
            await filter?.edit(`${filter.content} \n [${author.shortHandle}]:${text}`)
            }catch (err){
            
                console.log(err);
                return
            }
        }
        
    }
})

client.login(process.env.TOKEN)