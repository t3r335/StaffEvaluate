const logger = require('./utils/logger');

// Configuration object with environment variable fallbacks
const config = {
    // Discord Bot Configuration
    bot: {
        token: process.env.DISCORD_BOT_TOKEN || '',
    },
    
    // Server Configuration
    server: {
        guildId: process.env.GUILD_ID || '',
        staffRoleId: process.env.STAFF_ROLE_ID || '',
        evaluationChannelId: process.env.EVALUATION_CHANNEL_ID || '',
    },
    
    // Evaluation Configuration
    evaluation: {
        // Reactions to add to evaluation messages
        reactions: ['✅', '❌'],
        
        // Message template for staff evaluations
        messageTemplate: (user) => {
            const timestamp = new Date().toLocaleString('ar-EG');
            const botName = process.env.BOT_INSTANCE_NAME || 'REPLIT-BOT';
            const randomId = Math.random().toString(36).substring(2, 8).toUpperCase();
            return `📋 **Staff Evaluation**\n\n👤 **Member:** ${user}\n\n**Instructions:** React with ✅ to approve or ❌ to disapprove this staff member.\n\n🤖 **Source:** ${botName}-${randomId} | ${timestamp}`;
        },
        
        // Embed color (optional)
        embedColor: 0x3498db,
    },
    
    // Permissions Configuration
    permissions: {
        // Permissions that exempt users from evaluation (server admins/owners)
        exemptPermissions: [
            'Administrator',
            'ManageGuild',
            'ManageRoles'
        ],
        
        // Role IDs that exempt users from evaluation (optional)
        exemptRoleIds: process.env.EXEMPT_ROLE_IDS ? process.env.EXEMPT_ROLE_IDS.split(',') : [],
    },
    
    // Logging Configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        enableConsole: process.env.ENABLE_CONSOLE_LOGGING !== 'false',
    }
};

// Validation function
function validateConfig() {
    const requiredFields = [
        { key: 'bot.token', value: config.bot.token, name: 'DISCORD_BOT_TOKEN' },
        { key: 'server.guildId', value: config.server.guildId, name: 'GUILD_ID' },
        { key: 'server.staffRoleId', value: config.server.staffRoleId, name: 'STAFF_ROLE_ID' },
        { key: 'server.evaluationChannelId', value: config.server.evaluationChannelId, name: 'EVALUATION_CHANNEL_ID' }
    ];
    
    const missingFields = requiredFields.filter(field => !field.value);
    
    if (missingFields.length > 0) {
        logger.error('❌ Missing required environment variables:');
        missingFields.forEach(field => {
            logger.error(`   - ${field.name} (${field.key})`);
        });
        return false;
    }
    
    return true;
}

// Initialize logger with configuration
logger.initialize(config);

// Validate configuration on module load
if (!validateConfig()) {
    logger.error('❌ Configuration validation failed. Please check your environment variables.');
    process.exit(1);
}

logger.info('✅ Configuration loaded successfully');

module.exports = config;
