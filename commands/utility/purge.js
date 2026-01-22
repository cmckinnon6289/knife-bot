const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('purge')
		.setDescription('Replies with Pong!')
        .addNumberOption(option =>
            option
                .setName('number')
                .setDescription('number messages to bulk delete')
                .setRequired(true)
        ),
	async execute(interaction) {
        const num = interaction.options.getNumber('number')
		await interaction.channel.bulkDelete(num)
        .then(async messages => await interaction.reply(`deleted ${messages.size} messages`));
	},
};