import { ChatInputCommandInteraction, SlashCommandBuilder, REST,Routes, RESTPostAPIApplicationCommandsJSONBody, RESTPostAPIChatInputApplicationCommandsJSONBody, SlashCommandOptionsOnlyBuilder} from "discord.js"

class Command{
    commandData:SlashCommandBuilder|SlashCommandOptionsOnlyBuilder;
    execute:(interaction:ChatInputCommandInteraction)=>Promise<void>;
    constructor(cd:SlashCommandBuilder|SlashCommandOptionsOnlyBuilder, exec:(interaction: ChatInputCommandInteraction)=>Promise<void>){
        this.commandData=cd;
        this.execute=exec;
    }
}

class CommandLibrary {
    commands:Map<string,Command>;
    constructor() {
        this.commands=new Map<string,Command>;
    }
    registerCommand(command:Command,name:string){
        this.commands.set(name,command);
    }

    async implementCommands(){
        const rest = new REST().setToken(process.env.TOKEN??"");
        let arrCommands:RESTPostAPIChatInputApplicationCommandsJSONBody[]=[];

        this.commands.forEach(command=>{
            arrCommands.push(command.commandData.toJSON())
        })

        try{
            /* await rest.put(Routes.applicationGuildCommands(process.env.CLIENTID??"",process.env.GUILDID??""),{body:arrCommands}) */
            await rest.put(Routes.applicationCommands(process.env.CLIENTID??""),{body:arrCommands})
        }catch(err){
            console.log(err)
        }

    }

}


export {Command,CommandLibrary}