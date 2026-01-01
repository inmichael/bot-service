import { TelegrafContext } from "src/shared/interfaces";
import { Telegraf } from "telegraf";

import { registerContactHandler } from "./contact.handler";
import { registerStartHandler } from "./start.handler";

export function registerBotHandlers(bot: Telegraf<TelegrafContext>) {
	registerStartHandler(bot);
	registerContactHandler(bot);
}
