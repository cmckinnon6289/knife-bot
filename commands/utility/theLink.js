const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('the-link')
		.setDescription('sends The Link letter by letter')
        .addUserOption(option =>
            option
                .setName('dm-spam')
                .setDescription('dms The Link')
                .setRequired(true)
        ),
	async execute(interaction) {
        const user = interaction.user.id != "412283414817931265" ? interaction.options.getUser('dm-spam') : interaction.user;
        if (!user.dmChannel) {
            await user.createDM(true);
        }
        await interaction.reply('beginning')
        try {
            await user.send('3')
            await user.send('h')
            await user.send('G')
            await user.send('D')
            await user.send('Z')
            await user.send('b')
            await user.send('m')
            await user.send('d')
            await user.send('c')
            await user.send('V')
            await interaction.followUp('done');
        } catch (e) {
            console.log(e);
            await interaction.followUp('ohh..... this is really embarassing....')
        }
	},
};