const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('checkvc')
		.setDescription('checkvc')
        .addUserOption(option => 
            option
                .setName('check')
                .setDescription('user to check')
                .setRequired(true)
        ),
	async execute(interaction) {
        if (interaction.user.id === "160868562284576768") {
		    const yasin = interaction.options.getMember('check');
            console.log(yasin.voice);
            await interaction.reply({content: "check console"});
        } else await interaction.reply({content: 'go away.', ephermeral: true});
	},
};