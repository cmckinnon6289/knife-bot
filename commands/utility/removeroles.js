const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('remove-roles')
		.setDescription('remove roles')
        .addRoleOption(option =>
            option
                .setName('role')
                .setDescription('The role to remove')
                .setRequired(true))
        .addUserOption(option =>
            option
                .setName('target')
                .setDescription('The member to die')
                .setRequired(true)),
	async execute(interaction) {
        if (interaction.user.id === '160868562284576768') {
            const role = interaction.options.getRole("role");
            const member = interaction.options.getMember("target");
            await member.roles.remove(role);
            interaction.reply({content: "done", ephermal: true})
        }
	},
};