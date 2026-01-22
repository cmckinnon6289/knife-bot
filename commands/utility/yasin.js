const { SlashCommandBuilder } = require('discord.js');

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

module.exports = {
	data: new SlashCommandBuilder()
		.setName('shutup')
		.setDescription('NOBODY ASKED HOLY SHIT')
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('LIKE DID ANYBODY ASK?')
                .setRequired(true))
        .addNumberOption(option =>
            option 
                .setName('seconds')
                .setDescription('TIME TO SHUT THEM UP FOR')
                .setRequired(true)
        ),
	async execute(interaction) {
		if (interaction.user.id != "412283414817931265") {
            const yasin = interaction.options.getMember('target');
            const time = Number(interaction.options.getNumber('seconds'));
            if (yasin.voice.channelId) {
                await interaction.reply(`he\'s being constantly muted for ${time} seconds`)
                for (let i=0; i<time; i++) {
                    if (!yasin.voice.mute) await yasin.voice.setMute(true, "this is the only way it works");
                    console.log(i);
                    await sleep(1000);
                }
                await interaction.followUp('it\'s done');
            } else await interaction.reply('not connected didn\'t ask go home')
        } else await interaction.reply("shut up go home")
	},
}