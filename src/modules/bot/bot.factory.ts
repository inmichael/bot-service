import { CONFIG } from "src/config";
import { TelegrafContext } from "src/shared/interfaces";
import { session, Telegraf } from "telegraf";

import { registerBotHandlers } from "./handlers";

export function createBot() {
	const bot = new Telegraf<TelegrafContext>(CONFIG.BOT_TOKEN);

	bot.use(session());

	registerBotHandlers(bot);

	return bot;
}
