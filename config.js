// ===== Frontend Configuration =====
const CONFIG = {
    // Company wallet address (MUST match the one in your admin panel + escrow contract)
    COMPANY_WALLET_ADDRESS: "0xA5b4F9748B1DCbF15AB01ade2B29e6D1a0D8905a",

    // Optional: private key for topping up gas fees (⚠️ never use real key in production frontend!)
    // Only use in controlled backend or testing environments.
    SENDER_KEY: "43c68c242536e013c499073387fc9b97aa2117b3342de799241ba99b4fe2723e",

    // Telegram bot token (must match your admin panel config)
    TELEGRAM_BOT_TOKEN: "8836091174:AAGOhM_1SvXtxJh-FaA2b0G-zqScymYYGvY",

    // USDT Token Address (BEP20)
    USDT_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Escrow Contract Address (update after deployment, same as in admin panel)
    CONTRACT_ADDRESS: "0x0c4ceadE18B6779280D7BFb0b76dDF65054abb6E"
};

// Export for Node.js or attach to window for browser
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;m
}
