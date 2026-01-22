const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('give-roles')
		.setDescription('give roles')
        .addRoleOption(option =>
            option
                .setName('role')
                .setDescription('The role to add')
                .setRequired(true))
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to kick')
                .setRequired(true)),
	async execute(interaction) {
        if (interaction.user.id === '160868562284576768') {
            const role = interaction.options.getRole("role");
            const member = interaction.options.getMember("target");
            await member.roles.add(role);
            interaction.reply({content: "done", ephermal: true})
        }
	},
};